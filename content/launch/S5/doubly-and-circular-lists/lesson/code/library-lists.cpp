#include <bits/stdc++.h>
using namespace std;

string show(const list<int>& l) {
    string s;
    for (int v : l) s += " " + to_string(v);
    return s;
}

int main() {
    // std::list is a doubly linked list. Erase and insert at an iterator are O(1).
    list<int> l = {10, 20, 30, 40, 50};
    auto it30 = next(l.begin(), 2);          // walking to it is O(n); keep it once you have it
    auto it40 = next(it30);
    l.erase(it30);                           // O(1). it30 is now invalid: never use it again
    cout << "erase 30 by its iterator:" << show(l) << "\n";
    cout << "the iterator to 40 still works: " << *it40 << "\n";  // other iterators stay valid
    l.insert(it40, 35);                      // O(1): insert before 40
    cout << "insert 35 before 40:" << show(l) << "\n";
    l.splice(l.begin(), l, prev(l.end()));   // O(1): move the last node to the front, no copy
    cout << "move 50 to the front:" << show(l) << "\n";
    cout << "backward:";
    for (auto r = l.rbegin(); r != l.rend(); ++r) cout << " " << *r;
    cout << "\n";
    for (auto it = l.begin(); it != l.end();) {  // erase while walking: use what erase returns
        if (*it % 20 == 0) it = l.erase(it);
        else ++it;
    }
    cout << "erase multiples of 20 in one pass:" << show(l) << "\n";

    list<int> big;
    for (int v = 1; v <= 200000; v++) big.push_back(v);
    for (auto it = big.begin(); it != big.end();) {
        if (*it % 2 == 1) it = big.erase(it);
        else ++it;
    }
    long long sum = 0;
    for (int v : big) sum += v;
    cout << "big: 200000 -> " << big.size() << " left, sum " << sum << "\n";

    // A library LRU: list of (key, value), most recent first, and a map key -> iterator.
    int cap = 2;
    list<pair<int, int>> order;
    unordered_map<int, list<pair<int, int>>::iterator> where;
    auto get = [&](int key) {
        auto f = where.find(key);
        if (f == where.end()) return -1;
        order.splice(order.begin(), order, f->second);  // O(1); the iterator stays valid
        return f->second->second;
    };
    auto put = [&](int key, int val) {
        auto f = where.find(key);
        if (f != where.end()) { f->second->second = val; order.splice(order.begin(), order, f->second); return; }
        if ((int)order.size() == cap) { where.erase(order.back().first); order.pop_back(); }
        order.push_front({key, val});
        where[key] = order.begin();
    };
    put(1, 100); put(2, 200);
    int g1 = get(1);
    put(3, 300);
    int g2 = get(2);
    put(1, 111); put(4, 400);
    int g3 = get(3), g4 = get(4);
    cout << "library LRU gets: " << g1 << " " << g2 << " " << g3 << " " << g4 << "; order (recent first):";
    for (auto& e : order) cout << " " << e.first << "=" << e.second;
    cout << "\n";
    return 0;
}
