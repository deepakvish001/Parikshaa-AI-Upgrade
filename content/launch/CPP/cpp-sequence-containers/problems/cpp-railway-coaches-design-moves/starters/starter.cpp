#include <iostream>
#include <algorithm>
#include <deque>
#include <iterator>
#include <list>
#include <vector>
using namespace std;

// Write the class Yard here.
class Yard {
public:
    Yard(int k, int maxCoach) {}
    void arrive(int c, int t) {}
    void moveBehind(int c, int d) {}
    void moveBlock(int a, int b, int t) {}
    void scrap(int c) {}
    int behind(int c) { return 0; }
    void toShed(int t) {}
    void fromShed(int t) {}
    int front(int t) { return 0; }
    int back(int t) { return 0; }
    vector<int> coaches(int t) { return vector<int>(); }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    Yard yard(k, q);
    int made = 0;
    while (q--) {
        int op, x;
        cin >> op >> x;
        if (op == 1) {
            yard.arrive(++made, x);
        } else if (op == 2) {
            int d;
            cin >> d;
            yard.moveBehind(x, d);
        } else if (op == 3) {
            int b, t;
            cin >> b >> t;
            yard.moveBlock(x, b, t);
        } else if (op == 4) {
            yard.scrap(x);
        } else if (op == 5) {
            cout << yard.behind(x) << '\n';
        } else if (op == 6) {
            yard.toShed(x);
        } else if (op == 7) {
            yard.fromShed(x);
        } else {
            int f = yard.front(x);
            int b = yard.back(x);
            cout << f << ' ' << b << '\n';
        }
    }
    for (int t = 1; t <= k; t++) {
        vector<int> row = yard.coaches(t);
        if (row.empty()) cout << '-';
        for (size_t i = 0; i < row.size(); i++) cout << (i ? " " : "") << row[i];
        cout << '\n';
    }
    return 0;
}
