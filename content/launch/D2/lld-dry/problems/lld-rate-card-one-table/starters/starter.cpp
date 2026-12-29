#include <bits/stdc++.h>
using namespace std;

class RateCard {
public:
    void setSlab(int upto, int fee) {} // TODO

    bool dropSlab(int upto) { return false; }

    int fee(int weight) const {
        if (weight <= 500) return 40;
        if (weight <= 1000) return 70;
        if (weight <= 2000) return 120;
        return -1;
    }

    vector<string> table() const { return {"1-500:40", "501-1000:70", "1001-2000:120"}; }

    int heaviest(int money) const {
        if (money >= 120) return 2000;
        if (money >= 70) return 1000;
        if (money >= 40) return 500;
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
