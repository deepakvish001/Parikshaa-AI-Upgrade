#include <bits/stdc++.h>
using namespace std;

class CheckPool {
    vector<int> row;
    unordered_map<int, int> place;

public:
    CheckPool() {}
    int join(int id) {
        if (place.count(id)) return 0;
        place[id] = row.size();
        row.push_back(id);
        return 1;  // viz: join
    }
    int leave(int id) {
        auto it = place.find(id);
        if (it == place.end()) return 0;
        int p = it->second;
        int last = row.back();
        place.erase(it);
        row[p] = last;
        place[last] = p;
        row.pop_back();
        return 1;  // viz: leave
    }
    int pick(int r) {
        return row.empty() ? -1 : row[r % row.size()];  // viz: pick
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    CheckPool pool;
    while (q--) {
        char kind;
        int x;
        cin >> kind >> x;
        cout << (kind == 'J' ? pool.join(x) : kind == 'L' ? pool.leave(x) : pool.pick(x)) << '\n';
    }
    return 0;
}
