#include <bits/stdc++.h>
using namespace std;

class RateCard {
    map<int, int> fees{{500, 40}, {1000, 70}, {2000, 120}};

public:
    void setSlab(int upto, int fee) { fees[upto] = fee; }

    bool dropSlab(int upto) { return fees.erase(upto) > 0; }

    int fee(int weight) const {
        auto slab = fees.lower_bound(weight);
        return slab == fees.end() ? -1 : slab->second;
    }

    vector<string> table() const {
        vector<string> rows;
        int low = 1;
        for (auto slab = fees.begin(); slab != fees.end(); ++slab) {
            auto after = std::next(slab);
            if (after != fees.end() && after->second == slab->second) continue;
            rows.push_back(to_string(low) + "-" + to_string(slab->first) + ":" + to_string(slab->second));
            low = slab->first + 1;
        }
        return rows;
    }

    int heaviest(int money) const {
        for (auto slab = fees.rbegin(); slab != fees.rend(); ++slab) {
            if (slab->second <= money) return slab->first;
        }
        return 0;
    }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, RateCard> cards;
    RateCard* card = &cards["main"];
    while (q--) {
        string what, name;
        int a, b;
        cin >> what;
        if (what == "card") { cin >> name; card = &cards[name]; }
        else if (what == "set") { cin >> a >> b; card->setSlab(a, b); }
        else if (what == "drop") { cin >> a; cout << (card->dropSlab(a) ? "yes" : "no") << "\n"; }
        else if (what == "fee") { cin >> a; cout << card->fee(a) << "\n"; }
        else if (what == "heaviest") { cin >> a; cout << card->heaviest(a) << "\n"; }
        else {
            string line;
            for (const string& row : card->table()) line += (line.empty() ? "" : " ") + row;
            cout << (line.empty() ? "-" : line) << "\n";
        }
    }
}
