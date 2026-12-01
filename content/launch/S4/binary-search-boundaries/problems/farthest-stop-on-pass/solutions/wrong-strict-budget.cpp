#include <bits/stdc++.h>
using namespace std;

// Bug: treats the card as able to pay only when the fare is less than B (p[r] < p[l] + B). A ride that costs
// exactly B is allowed, so when the balance is just enough it stops 1 stop early.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> f(n + 1, 0);
    for (int i = 1; i < n; i++) cin >> f[i];
    vector<long long> p(n + 1, 0);
    for (int i = 2; i <= n; i++) p[i] = p[i - 1] + f[i - 1];
    string out;
    while (q--) {
        int l;
        long long b;
        cin >> l >> b;
        long long lim = p[l] + b;
        int lo = l, hi = n, ans = l;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (p[mid] < lim) { ans = mid; lo = mid + 1; }
            else hi = mid - 1;
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
