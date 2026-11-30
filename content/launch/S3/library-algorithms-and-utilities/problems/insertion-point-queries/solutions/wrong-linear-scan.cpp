#include <bits/stdc++.h>
using namespace std;

// Bug (speed): right answers, but each query walks from the left until it meets a score >= x.
// When x is above every score, that is all n scores: 10^5 queries times 10^5 scores.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    string out;
    for (int j = 0; j < q; j++) {
        int x;
        cin >> x;
        int p = 0;
        while (p < n && a[p] < x) p++;
        out += to_string(p) + (p < n && a[p] == x ? " YES\n" : " NO\n");
    }
    cout << out;
    return 0;
}
