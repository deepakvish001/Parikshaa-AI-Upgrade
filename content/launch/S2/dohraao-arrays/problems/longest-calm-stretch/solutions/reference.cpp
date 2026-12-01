#include <bits/stdc++.h>
using namespace std;

// cur = length of the calm stretch that ends at box i; best is checked at every step,
// so the last stretch needs no extra check after the loop. The gap is computed in 64-bit.
int longestCalm(const vector<long long>& a, long long d) {
    int best = 1;
    int cur = 1;
    for (int i = 1; i < (int)a.size(); i++) {
        long long gap = llabs(a[i] - a[i - 1]);
        if (gap <= d) {
            cur++;
        } else {
            cur = 1;
        }
        best = max(best, cur);  // viz: step
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << longestCalm(a, d) << '\n';
    return 0;
}
