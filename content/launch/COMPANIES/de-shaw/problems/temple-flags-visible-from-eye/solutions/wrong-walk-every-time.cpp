#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    while (q--) {
        int kind, x, y;
        cin >> kind >> x >> y;
        if (kind == 1) { h[x - 1] = y; continue; }
        int top = y, seen = 0;
        for (int i = x - 1; i < n; i++)
            if (h[i] > top) { top = h[i]; seen++; }
        cout << seen << '\n';
    }
}
