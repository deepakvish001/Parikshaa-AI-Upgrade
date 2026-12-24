#include <bits/stdc++.h>
using namespace std;

class RiderBoard {
    set<tuple<int, int, int>> order;  // (-total, change number, rider)
    unordered_map<int, pair<int, int>> at;  // rider -> (total, change number)
    int turn = 0;

    int leader() {
        return order.empty() ? 0 : get<2>(*order.begin());
    }

public:
    int add(int rider, int points) {
        int total = 0;
        auto it = at.find(rider);
        if (it != at.end()) {
            total = it->second.first;
            order.erase({-total, it->second.second, rider});
        }
        total += points;
        at[rider] = {total, ++turn};
        order.insert({-total, turn, rider});
        return leader();  // viz: add
    }
    int leave(int rider) {
        auto it = at.find(rider);
        if (it != at.end()) {
            order.erase({-it->second.first, it->second.second, rider});
            at.erase(it);
        }
        return leader();  // viz: gone
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    RiderBoard board;
    while (q--) {
        char op;
        int rider, points;
        cin >> op >> rider;
        if (op == 'A') {
            cin >> points;
            cout << board.add(rider, points) << '\n';
        } else {
            cout << board.leave(rider) << '\n';
        }
    }
    return 0;
}
