#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every question it checks the 4 review days of every mistake.
// That is 4 * m * q checks, about 7.6 * 10^9 for 5 * 10^4 mistakes and 3.8 * 10^4 questions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<long long> d(m);
    for (auto &x : d) cin >> x;
    const long long off[4] = {1, 3, 7, 21};
    string out;
    while (q--) {
        long long l, r;
        cin >> l >> r;
        long long cnt = 0;
        for (int i = 0; i < m; i++)
            for (int k = 0; k < 4; k++) {
                long long day = d[i] + off[k];
                if (l <= day && day <= r) cnt++;
            }
        out += to_string(cnt);
        out += '\n';
    }
    cout << out;
    return 0;
}
