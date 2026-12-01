#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n + 1), T(n + 1, 0), best(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    // T[i] = a[1] + ... + a[i]; best[i] = max(T[1], ..., T[i]). T[0] = 0 is not a day, so it
    // never enters the max: best[1] is T[1] itself.
    for (int i = 1; i <= n; i++) {
        T[i] = T[i - 1] + a[i];
        best[i] = (i == 1) ? T[i] : max(best[i - 1], T[i]);   // viz: grow
    }
    string out;
    while (q--) {
        int r;
        cin >> r;
        out += to_string(best[r]);   // viz: ask
        out += '\n';
    }
    cout << out;
    return 0;
}
