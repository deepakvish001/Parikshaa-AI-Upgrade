#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string gaps;
    cin >> n >> q >> gaps;
    vector<long long> when(n);
    long long now = 0;
    for (int i = 0; i < n; i++) when[i] = now += gaps[i] - '0';
    while (q--) {
        int kind, l, r, v;
        cin >> kind >> l >> r;
        if (kind == 1) {
            long long slow = 0;
            for (int i = l - 1; i < r; i++) {
                slow = max(slow, when[i]);
                when[i] = slow;
            }
        } else if (kind == 2) {
            cin >> v;
            for (int i = l - 1; i < r; i++) when[i] += v;
        } else {
            long long answer = 0;
            for (int i = l - 1; i < r; i++) answer += when[i];
            cout << answer << '\n';
        }
    }
}
