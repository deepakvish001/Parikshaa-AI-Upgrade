#include <bits/stdc++.h>
using namespace std;

// An offer of a ride to a driver; driver 0 says that nobody was found.
struct Offer {
    int ride, driver;
};

class Matcher {
    struct Place {
        int x, y, when;
    };

    int reach, wait, fresh;
    unordered_map<int, Place> places;
    unordered_map<long long, unordered_set<int>> cells;  // a number for each cell -> the drivers standing there
    unordered_map<int, Place> pickups;
    unordered_map<int, set<int>> asked;   // ride -> every driver it was offered to
    unordered_map<int, int> open;         // ride -> the driver who has its open offer
    unordered_set<int> engaged;           // drivers with an open offer or a rider
    unordered_set<int> riding;
    unordered_map<int, vector<Offer>> made;  // second -> the offers made in it

    // One number for a column and a row: no row passes 10^6 + 1.
    static long long key(long long column, int row) { return column * 2000000 + row; }
    long long cell(const Place& p) const { return key(p.x / reach, p.y / reach); }

    // The one search: nine cells hold everyone within reach. 0 when nobody fits.
    int nearest(int now, int ride) {
        const Place& pickup = pickups[ride];
        const set<int>& before = asked[ride];
        int column = pickup.x / reach, row = pickup.y / reach;
        pair<long long, int> best{LLONG_MAX, 0};
        for (int c = column - 1; c <= column + 1; c++) {
            for (int r = row - 1; r <= row + 1; r++) {
                auto here = cells.find(key(c, r));
                if (here == cells.end()) continue;
                for (int driver : here->second) {
                    const Place& p = places[driver];
                    if (engaged.count(driver) || before.count(driver) || now - p.when > fresh) continue;
                    long long dx = p.x - pickup.x, dy = p.y - pickup.y, gap = dx * dx + dy * dy;
                    if (gap <= (long long)reach * reach) best = min(best, {gap, driver});
                }
            }
        }
        return best.second;
    }

    Offer offer(int now, int ride) {
        Offer made_now{ride, nearest(now, ride)};
        if (made_now.driver != 0) {
            open[ride] = made_now.driver;
            engaged.insert(made_now.driver);
            asked[ride].insert(made_now.driver);
            made[now].push_back(made_now);
        }
        return made_now;
    }

    bool is_open(int ride, int driver) const {
        auto it = open.find(ride);
        return it != open.end() && it->second == driver;
    }

    void end(int ride) {
        engaged.erase(open[ride]);
        open.erase(ride);
    }

public:
    Matcher(int reach, int wait, int fresh) : reach(reach), wait(wait), fresh(fresh) {}

    void at(int now, int driver, int x, int y) {
        if (auto old = places.find(driver); old != places.end()) cells[cell(old->second)].erase(driver);
        places[driver] = {x, y, now};
        cells[cell(places[driver])].insert(driver);
    }

    vector<Offer> ask(int now, int ride, int x, int y) {
        pickups[ride] = {x, y, now};
        return {offer(now, ride)};
    }

    bool yes(int now, int driver, int ride) {
        if (!is_open(ride, driver)) return false;
        open.erase(ride);
        riding.insert(driver);
        return true;
    }

    vector<Offer> no(int now, int driver, int ride) {
        if (!is_open(ride, driver)) return {};
        end(ride);
        return {offer(now, ride)};
    }

    void done(int now, int driver) {
        if (riding.erase(driver)) engaged.erase(driver);
    }

    vector<Offer> tick(int now) {
        auto old = made.find(now - wait);
        if (old == made.end()) return {};
        set<int> ended;
        for (auto [ride, driver] : old->second)
            if (is_open(ride, driver)) ended.insert(ride);
        made.erase(old);
        for (int ride : ended) end(ride);
        vector<Offer> offers;
        for (int ride : ended) offers.push_back(offer(now, ride));
        return offers;
    }
};

// ---- The program around your class. ----
void show(int now, const vector<Offer>& offers) {
    for (auto [ride, driver] : offers) {
        cout << now << " " << ride;
        if (driver == 0) cout << " nobody\n";
        else cout << " offered " << driver << "\n";
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, reach, wait, fresh;
    cin >> q >> reach >> wait >> fresh;
    Matcher matcher(reach, wait, fresh);
    int clock = -1;
    for (int i = 1; i < q; i++) {
        string word;
        int now, a, b, c;
        cin >> word >> now >> a;
        while (clock < now) {
            clock++;
            show(clock, matcher.tick(clock));
        }
        if (word == "at") {
            cin >> b >> c;
            matcher.at(now, a, b, c);
        } else if (word == "ask") {
            cin >> b >> c;
            show(now, matcher.ask(now, a, b, c));
        } else if (word == "no") {
            cin >> b;
            show(now, matcher.no(now, a, b));
        } else if (word == "done") {
            matcher.done(now, a);
        } else {
            cin >> b;
            cout << now << " " << b << (matcher.yes(now, a, b) ? " taken " : " late ") << a << "\n";
        }
    }
}
