#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string old;
    cin >> n >> q >> old;
    vector<int> longest(n), last(n, 0);
    for (int i = 0; i < n; i++) longest[i] = old[i] - '0';
    while (q--) {
        int kind, t, l, r;
        cin >> kind >> t >> l >> r;
        if (kind == 1) {
            for (int i = l - 1; i < r; i++) {
                longest[i] = max(longest[i], t - last[i]);
                last[i] = t;
            }
        } else {
            long long answer = 0;
            for (int i = l - 1; i < r; i++) answer += max(longest[i], t - last[i]);
            cout << answer << '\n';
        }
    }
}
