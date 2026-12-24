#include <bits/stdc++.h>
using namespace std;

class PointsBook {

public:
    void join(int id, int points) {
        (void)id;
        (void)points;
    }
    void bonus(int d) {
        (void)d;
    }
    long long get(int id) {
        return -1;
    }
    long long leave(int id) {
        return -1;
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
