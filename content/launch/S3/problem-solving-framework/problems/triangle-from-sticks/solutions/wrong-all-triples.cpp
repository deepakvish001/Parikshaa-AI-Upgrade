#include <bits/stdc++.h>
using namespace std;

// Bug: the brute force in C++. Every 3 rods are tried, about n^3 / 6 tests: 1.3*10^15 for
// n = 200000. The answer is right, but it never finishes in time.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());
    long long bx = -1, by = -1, bz = -1;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            for (int k = j + 1; k < n; k++)
                if (a[i] + a[j] > a[k] &&
                    make_tuple(a[k], a[j], a[i]) > make_tuple(bz, by, bx)) {
                    bx = a[i];
                    by = a[j];
                    bz = a[k];
                }
    if (bz < 0) cout << "NO\n";
    else cout << "YES\n" << bx << ' ' << by << ' ' << bz << '\n';
    return 0;
}
