#include <bits/stdc++.h>
using namespace std;

// Bug: assumes the k closest stalls sit evenly around x. It finds the first stall >= x and takes the window
// that starts k / 2 stalls before it (clamped to the lane). When the stalls on 1 side are much closer than
// on the other, the true window is lopsided and this one is wrong.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    string out;
    while (q--) {
        long long x;
        int k;
        cin >> x >> k;
        int i = lower_bound(a.begin(), a.end(), x) - a.begin();
        int L = max(0, min(n - k, i - k / 2));
        for (int t = L; t < L + k; t++) {
            if (t > L) out += ' ';
            out += to_string(a[t]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
