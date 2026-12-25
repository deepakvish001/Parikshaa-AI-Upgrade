#include <cstdlib>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

// Write auto nearestFirst(int home) here.
auto nearestFirst(int home) {
    return priority_queue<int>();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p1, p2, q;
    cin >> p1 >> p2 >> q;
    auto first = nearestFirst(p1);
    auto second = nearestFirst(p2);
    while (q--) {
        int kind, s;
        cin >> kind >> s;
        auto& orders = s == 1 ? first : second;
        if (kind == 1) {
            int x;
            cin >> x;
            orders.push(x);
        } else if (orders.empty()) {
            cout << -1000000 << '\n';
        } else {
            cout << orders.top() << '\n';
            orders.pop();
        }
    }
    return 0;
}
