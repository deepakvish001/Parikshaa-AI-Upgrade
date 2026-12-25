#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string digits;
    cin >> n >> q >> digits;
    vector<int> gap(n), marks(n, 0);
    for (int i = 0; i < n; i++) gap[i] = digits[i] - '0';
    while (q--) {
        int kind, l, r, v;
        cin >> kind >> l >> r;
        if (kind == 1) {
            cin >> v;
            for (int i = l - 1; i < r; i++) {
                gap[i] -= v;
                if (gap[i] < 0) {
                    gap[i] = 0;
                    marks[i]++;
                }
            }
        } else {
            long long answer = 0;
            for (int i = l - 1; i < r; i++) answer += marks[i];
            cout << answer << '\n';
        }
    }
}
