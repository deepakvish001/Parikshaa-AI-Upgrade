#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> walk(n + 1, 0);
    vector<long long> before(n + 1, 0);
    for (int t = 1; t <= q; t++) {
        int kind, p, x;
        cin >> kind >> p >> x;
        if (kind == 1) {
            for (int i = 1; i <= n; i++) {
                int now = x + abs(i - p);
                if (t == 1) walk[i] = now;
                if (now < walk[i]) {
                    before[i] += (long long)(walk[i] - now) * (t - 1);
                    walk[i] = now;
                }
            }
        } else {
            long long answer = 0;
            for (int i = p; i <= x; i++) answer += (long long)walk[i] * t + before[i];
            cout << answer << '\n';
        }
    }
}
