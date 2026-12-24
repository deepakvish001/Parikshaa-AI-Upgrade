#include <bits/stdc++.h>
using namespace std;

class PriceMemory {
    struct Entry {
        int item, price, units;
    };
    long long space, total = 0;
    list<Entry> items;  // newest at the front
    unordered_map<int, list<Entry>::iterator> where;

public:
    PriceMemory(int space) : space(space) {}
    int save(int item, int price, int size) {
        auto it = where.find(item);
        if (it != where.end()) {
            total -= it->second->units;
            items.erase(it->second);
        }
        items.push_front({item, price, size});
        where[item] = items.begin();
        total += size;  // viz: save
        int removed = 0;
        while (total > space) {
            total -= items.back().units;
            where.erase(items.back().item);
            items.pop_back();
            removed++;  // viz: drop
        }
        return removed;
    }
    int lookUp(int item) {
        auto it = where.find(item);
        if (it == where.end()) return -1;
        items.splice(items.begin(), items, it->second);  // viz: look
        return it->second->price;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int space, q;
    cin >> space >> q;
    PriceMemory memory(space);
    while (q--) {
        char op;
        int item, price, units;
        cin >> op >> item;
        if (op == 'L') cout << memory.lookUp(item) << '\n';
        else {
            cin >> price >> units;
            cout << memory.save(item, price, units) << '\n';
        }
    }
    return 0;
}
