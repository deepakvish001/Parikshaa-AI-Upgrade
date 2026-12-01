#include <bits/stdc++.h>
using namespace std;

// Bug: computes want = (pre - need) % p. In C++ that is negative whenever pre < need, so the
// key is never in the map and every cut that needs it is missed.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long p;
    cin >> n >> p;
    vector<long long> a(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        total += a[i];
    }
    long long need = total % p;
    if (need == 0) {
        cout << 0 << '\n';
        return 0;
    }
    unordered_map<long long, int> last;
    last[0] = 0;
    long long pre = 0;
    int best = n;
    for (int j = 1; j <= n; j++) {
        pre = (pre + a[j - 1]) % p;
        long long want = (pre - need) % p;
        auto it = last.find(want);
        if (it != last.end() && j - it->second < best) best = j - it->second;
        last[pre] = j;
    }
    cout << (best < n ? best : -1) << '\n';
    return 0;
}
