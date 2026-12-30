#include <bits/stdc++.h>
using namespace std;

// Given: the card's own delay, from 0 to spread, always the same.
int jitter(const string& card, int spread) {
    int sum = 0;
    for (size_t i = 0; i < card.size(); i++) sum += (i + 1) * card[i];
    return sum % (spread + 1);
}

class BalanceCache {
    struct Kept {
        int balance, end;
    };

    int life, spread;
    unordered_map<string, Kept> kept;
    set<pair<int, string>> ends;  // the end and the card, one for each kept balance

public:
    BalanceCache(int life, int spread) : life(life), spread(spread) {}

    void put(int now, const string& card, int balance) {
        if (auto old = kept.find(card); old != kept.end()) ends.erase({old->second.end, card});
        int end = now + life + jitter(card, spread);
        kept[card] = {balance, end};
        ends.insert({end, card});
    }

    optional<int> get(int now, const string& card) {
        auto it = kept.find(card);
        if (it == kept.end() || now >= it->second.end) return nullopt;
        return it->second.balance;
    }

    vector<string> sweep(int now) {
        vector<string> dead;
        while (!ends.empty() && ends.begin()->first <= now) {
            dead.push_back(ends.begin()->second);
            kept.erase(dead.back());
            ends.erase(ends.begin());
        }
        return dead;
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
