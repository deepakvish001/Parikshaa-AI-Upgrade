#include <bits/stdc++.h>
using namespace std;

// Wrong: a plain LRU cache with one list. It ignores the class and always evicts the least
// recently used tray, even a festival tray while regular trays are still on the counter.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int cap, q;
    cin >> cap >> q;
    list<pair<int, int>> order;  // (key, value), most recent first
    unordered_map<int, list<pair<int, int>>::iterator> where;
    string out;
    for (int i = 0; i < q; i++) {
        string op;
        cin >> op;
        if (op == "get") {
            int key;
            cin >> key;
            auto it = where.find(key);
            if (it == where.end()) {
                out += "-1\n";
            } else {
                order.splice(order.begin(), order, it->second);
                out += to_string(it->second->second) + "\n";
            }
        } else {
            int key, value, cls;
            cin >> key >> value >> cls;
            auto it = where.find(key);
            if (it != where.end()) {
                it->second->second = value;
                order.splice(order.begin(), order, it->second);
                continue;
            }
            if ((int)order.size() == cap) {
                where.erase(order.back().first);
                order.pop_back();
            }
            order.push_front({key, value});
            where[key] = order.begin();
        }
    }
    cout << out;
    return 0;
}
