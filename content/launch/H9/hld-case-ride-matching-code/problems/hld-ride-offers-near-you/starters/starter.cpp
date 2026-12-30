#include <bits/stdc++.h>
using namespace std;

// An offer of a ride to a driver; driver 0 says that nobody was found.
struct Offer {
    int ride, driver;
};

class Matcher {
public:
    Matcher(int reach, int wait, int fresh) {
        // TODO: the settings, and what you remember of drivers, rides and offers
    }

    void at(int now, int driver, int x, int y) {
    }

    vector<Offer> ask(int now, int ride, int x, int y) {
        return {};
    }

    bool yes(int now, int driver, int ride) {
        return false;
    }

    vector<Offer> no(int now, int driver, int ride) {
        return {};
    }

    void done(int now, int driver) {
    }

    vector<Offer> tick(int now) {
        return {};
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
