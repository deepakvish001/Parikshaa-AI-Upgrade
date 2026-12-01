#include <bits/stdc++.h>
using namespace std;

// Bug: forgets that the shrink loop can empty the window. With S = 0 and a day with a load above 0,
// the window becomes empty (l = r + 1) with total 0 == S, and the code records length 0, so it
// prints 0 where the answer is -1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    int best = -1, l = 0;
    long long s = 0;
    for (int r = 0; r < n; r++) {
        s += a[r];
        while (s > S) {
            s -= a[l];
            l++;
        }
        if (s == S) best = max(best, r - l + 1);
    }
    cout << best << '\n';
    return 0;
}
