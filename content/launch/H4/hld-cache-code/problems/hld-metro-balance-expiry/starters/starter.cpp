#include <bits/stdc++.h>
using namespace std;

// Given: the card's own delay, from 0 to spread, always the same.
int jitter(const string& card, int spread) {
    int sum = 0;
    for (size_t i = 0; i < card.size(); i++) sum += (i + 1) * card[i];
    return sum % (spread + 1);
}

class BalanceCache {
public:
    BalanceCache(int life, int spread) {
        // TODO: the settings, and what you keep for each card
    }

    void put(int now, const string& card, int balance) {
    }

    optional<int> get(int now, const string& card) {
        return nullopt;
    }

    vector<string> sweep(int now) {
        return {};
    }
};

// ---- The program around your class. ----
int main() {
    int q, life, spread;
    cin >> q >> life >> spread;
    BalanceCache cache(life, spread);
    for (int i = 1; i < q; i++) {
        string kind, card;
        int now, balance;
        cin >> kind >> now;
        if (kind == "put") {
            cin >> card >> balance;
            cache.put(now, card, balance);
        } else if (kind == "get") {
            cin >> card;
            optional<int> found = cache.get(now, card);
            cout << card << " " << (found ? to_string(*found) : "miss") << "\n";
        } else {
            vector<string> dead = cache.sweep(now);
            cout << "swept";
            for (auto& gone : dead) cout << " " << gone;
            cout << (dead.empty() ? " nothing\n" : "\n");
        }
    }
}
