#include <bits/stdc++.h>
using namespace std;

// Return true if some packets weigh exactly t.
bool canSow(int n, int t, const vector<int>& w) {
    vector<int> order = w;
    sort(order.rbegin(), order.rend());
    int left = t;
    for (int x : order) {
        if (x <= left) left -= x;
    }
    return left == 0;
}

int main() {
    int n, t;
    cin >> n >> t;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << (canSow(n, t, w) ? "yes" : "no") << '\n';
    return 0;
}
