#include <bits/stdc++.h>
using namespace std;

// Correct, but slow: from every start it grows the stretch until it becomes shaky.
// When the readings are calm, every stretch is steady and this is about n^2 / 2 steps.
long long countSteady(const vector<int>& v, int d) {
    int n = v.size();
    long long total = 0;
    for (int l = 0; l < n; l++) {
        int hi = v[l], lo = v[l];
        for (int r = l; r < n; r++) {
            hi = max(hi, v[r]);
            lo = min(lo, v[r]);
            if (hi - lo > d) break;
            total++;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> v(n);
    for (auto& x : v) cin >> x;
    cout << countSteady(v, d) << '\n';
    return 0;
}
