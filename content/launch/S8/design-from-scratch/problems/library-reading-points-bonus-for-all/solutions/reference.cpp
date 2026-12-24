#include <bits/stdc++.h>
using namespace std;

class PointsBook {
    long long given = 0;
    unordered_map<int, long long> base;

public:
    void join(int id, int points) {
        base[id] = points - given;  // viz: join
    }
    void bonus(int d) {
        given += d;  // viz: bonus
    }
    long long get(int id) {
        auto it = base.find(id);
        long long found = it == base.end() ? -1 : it->second + given;
        return found;  // viz: ask
    }
    long long leave(int id) {
        auto it = base.find(id);
        if (it == base.end()) return -1;
        long long had = it->second + given;
        base.erase(it);
        return had;  // viz: leave
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    PointsBook book;
    while (q--) {
        string op;
        int x, points;
        cin >> op >> x;
        if (op == "join") {
            cin >> points;
            book.join(x, points);
        } else if (op == "bonus") {
            book.bonus(x);
        } else if (op == "get") {
            cout << book.get(x) << '\n';
        } else {
            cout << book.leave(x) << '\n';
        }
    }
    return 0;
}
