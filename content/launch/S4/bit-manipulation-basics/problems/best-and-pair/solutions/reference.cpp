#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int ans = 0;
    vector<int> cand = a;   // the masks that have every bit of ans so far
    long long kept = (long long)cand.size();
    int mx = *max_element(a.begin(), a.end());
    int top = mx > 0 ? 31 - __builtin_clz(mx) : -1;   // __builtin_clz(0) is undefined, so 0 is handled apart
    for (int b = top; b >= 0; b--) {   // bits are numbered from 0, the lowest bit
        vector<int> withb;
        for (int x : cand)
            if ((x >> b) & 1) withb.push_back(x);
        if (withb.size() >= 2) {   // 2 candidates share bit b: it is worth more than all lower bits together
            cand.swap(withb);
            ans |= 1 << b;   // b <= 29, so an int shift is safe here
        }
        kept = (long long)cand.size();   // viz: bit
    }
    // every pair of candidates has AND exactly ans, and no other pair does
    long long pairs = kept * (kept - 1) / 2;   // viz: count
    cout << ans << " " << pairs << "\n";   // up to about 2 * 10^10 pairs: 64 bits
    return 0;
}
