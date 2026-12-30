#include <bits/stdc++.h>
using namespace std;

class Limit {
    struct Counts {
        int number, prev, cur;
    };

    int limit, window;
    unordered_map<string, Counts> counts;

    // The window's number and the 2 counts of the shop, as they are at `now`.
    Counts look(const string& shop, int now) const {
        int number = now / window;
        auto it = counts.find(shop);
        if (it == counts.end() || number > it->second.number + 1) return {number, 0, 0};
        const Counts& seen = it->second;
        return number == seen.number ? seen : Counts{number, seen.cur, 0};
    }

public:
    Limit(int limit, int window) : limit(limit), window(window) {}

    int left(const string& shop, int now) const {
        Counts c = look(shop, now);
        int weight = window - now % window;
        int room = (limit - c.cur) * window - c.prev * weight;
        return max(0, room) / window;
    }

    bool ask(const string& shop, int now) {
        if (left(shop, now) == 0) return false;
        Counts c = look(shop, now);
        c.cur++;
        counts[shop] = c;
        return true;
    }
};

// ---- The program around your class. ----
int main() {
    int q, most, window;
    cin >> q >> most >> window;
    Limit limit(most, window);
    for (int i = 1; i < q; i++) {
        string kind, shop;
        int now;
        cin >> kind >> now >> shop;
        if (kind == "ask") cout << shop << (limit.ask(shop, now) ? " served\n" : " refused\n");
        else cout << shop << " left " << limit.left(shop, now) << "\n";
    }
}
