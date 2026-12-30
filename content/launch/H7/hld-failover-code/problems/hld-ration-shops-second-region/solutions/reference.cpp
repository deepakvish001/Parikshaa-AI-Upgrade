#include <bits/stdc++.h>
using namespace std;

class Router {
    struct Region {
        string name;
        optional<bool> good;  // empty before the first check
        int since = 0;        // the check that began this run of good or bad ones

        void take(int now, bool isGood) {
            if (good == isGood) return;
            good = isGood;
            since = now;
        }
    };

    int slow, badFor, goodFor, hold;
    Region regions[2] = {{"home", nullopt, 0}, {"second", nullopt, 0}};
    int serving = 0;
    int moved = 0;

public:
    Router(int slow, int badFor, int goodFor, int hold) : slow(slow), badFor(badFor), goodFor(goodFor), hold(hold) {}

    string route(int now, optional<int> home, optional<int> second) {
        regions[0].take(now, home && *home <= slow);
        regions[1].take(now, second && *second <= slow);
        const Region &here = regions[serving], &other = regions[1 - serving];
        bool escape = !*here.good && now - here.since >= badFor;
        bool back = serving == 1 && now - other.since >= goodFor && now - moved >= hold;
        if (*other.good && (escape || back)) {
            serving = 1 - serving;
            moved = now;
        }
        return regions[serving].name;
    }
};

// ---- The program around your class. ----
optional<int> result(const string& word) {
    if (word == "x") return nullopt;
    return stoi(word);
}

int main() {
    int q, slow, badFor, goodFor, hold;
    cin >> q >> slow >> badFor >> goodFor >> hold;
    Router router(slow, badFor, goodFor, hold);
    string before = "home";
    for (int i = 1; i < q; i++) {
        int now;
        string home, second;
        cin >> now >> home >> second;
        string region = router.route(now, result(home), result(second));
        cout << now << " " << region << (region == before ? "\n" : " moved\n");
        before = region;
    }
}
