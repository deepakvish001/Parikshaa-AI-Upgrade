#include <bits/stdc++.h>
using namespace std;

class Train {
    struct Ticket {
        int seat, a, b;
        optional<int> end;  // of the hold; empty when paid
    };
    struct Shown {
        int when, number;
    };

    int keep, age;
    vector<vector<bool>> taken;  // taken[s][p]: part p (stop p to p + 1) of seat s + 1
    unordered_map<string, Ticket> tickets;
    queue<pair<int, string>> ends;      // end, name, in the order the holds were made
    map<pair<int, int>, Shown> shown;   // a, b -> the number on the page, read by count alone

    // Take away every hold that is over by now.
    void clear(int now) {
        while (!ends.empty() && ends.front().first <= now) {
            auto [end, name] = ends.front();
            ends.pop();
            if (auto it = tickets.find(name); it != tickets.end() && it->second.end == end) release(name);
        }
    }

    void mark(const Ticket& t, bool value) { fill(taken[t.seat].begin() + t.a, taken[t.seat].begin() + t.b, value); }

    void release(const string& name) {
        mark(tickets[name], false);
        tickets.erase(name);
    }

    bool is_free(const vector<bool>& row, int a, int b) const { return find(row.begin() + a, row.begin() + b, true) == row.begin() + b; }

    int stretch(const vector<bool>& row, int a, int b) const {
        while (a > 0 && !row[a - 1]) a--;
        while (b < (int)row.size() && !row[b]) b++;
        return b - a;
    }

public:
    Train(int seats, int stops, int keep, int age) : keep(keep), age(age), taken(seats, vector<bool>(stops - 1)) {}

    int hold(int now, const string& name, int a, int b) {
        clear(now);
        if (auto it = tickets.find(name); it != tickets.end()) return it->second.seat + 1;
        pair<int, int> best{INT_MAX, -1};  // the free stretch, the seat
        for (int s = 0; s < (int)taken.size(); s++)
            if (is_free(taken[s], a, b)) best = min(best, {stretch(taken[s], a, b), s});
        if (best.second < 0) return 0;
        tickets[name] = {best.second, a, b, now + keep};
        mark(tickets[name], true);
        ends.push({now + keep, name});
        return best.second + 1;
    }

    bool pay(int now, const string& name) {
        clear(now);
        auto it = tickets.find(name);
        if (it == tickets.end()) return false;
        it->second.end = nullopt;
        return true;
    }

    bool cancel(int now, const string& name) {
        clear(now);
        if (!tickets.count(name)) return false;
        release(name);
        return true;
    }

    int count(int now, int a, int b) {
        clear(now);
        auto it = shown.find({a, b});
        if (it != shown.end() && now < it->second.when + age) return it->second.number;
        int number = 0;
        for (auto& row : taken) number += is_free(row, a, b);
        shown[{a, b}] = {now, number};
        return number;
    }
};

// ---- The program around your class. ----
int main() {
    int q, seats, stops, keep, age;
    cin >> q >> seats >> stops >> keep >> age;
    Train train(seats, stops, keep, age);
    for (int i = 1; i < q; i++) {
        string word, name;
        int now, a, b;
        cin >> word >> now;
        if (word == "count") {
            cin >> a >> b;
            cout << a << "-" << b << " free " << train.count(now, a, b) << "\n";
            continue;
        }
        cin >> name;
        cout << name;
        if (word == "hold") {
            cin >> a >> b;
            int seat = train.hold(now, name, a, b);
            if (seat == 0) cout << " none\n";
            else cout << " seat " << seat << "\n";
        } else if (word == "pay") {
            cout << (train.pay(now, name) ? " paid\n" : " refund\n");
        } else {
            cout << (train.cancel(now, name) ? " back\n" : " nothing\n");
        }
    }
}
