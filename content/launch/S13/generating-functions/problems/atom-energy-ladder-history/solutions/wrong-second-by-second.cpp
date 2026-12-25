#include <bits/stdc++.h>
using namespace std;

int main() {
    int m, n, s, e;
    cin >> m >> n >> s >> e;
    vector<long long> a(m), u(m - 1), d(m - 1), now(m, 0), after(m);
    for (auto& x : a) cin >> x;
    for (auto& x : u) cin >> x;
    for (auto& x : d) cin >> x;
    now[s - 1] = 1;
    while (n-- > 0) {
        for (int i = 0; i < m; i++) {
            after[i] = now[i] * a[i] % 998244353;
            if (i > 0) after[i] += now[i - 1] * u[i - 1] % 998244353;
            if (i + 1 < m) after[i] += now[i + 1] * d[i] % 998244353;
            after[i] %= 998244353;
        }
        swap(now, after);
    }
    cout << now[e - 1] << '\n';
    return 0;
}
