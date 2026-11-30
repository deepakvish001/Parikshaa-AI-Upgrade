#include <bits/stdc++.h>
using namespace std;

// Only codes from lo to hi matter, so boxes 0 .. hi are enough: hi + 1 boxes.
int rarestInRange(const vector<int>& a, int lo, int hi) {
    vector<int> cnt(hi + 1, 0);
    for (int x : a) {
        if (x <= hi) {
            cnt[x]++;  // viz: count
        }
    }
    // Walk the shelf from lo to hi. Skip empty boxes: a code with count 0 was never issued.
    int best = -1;
    for (int v = lo; v <= hi; v++) {
        if (cnt[v] > 0 && (best == -1 || cnt[v] < cnt[best])) {
            best = v;  // viz: better
        }
    }
    // Strict < keeps the smaller code on a tie, because the walk goes up.
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, lo, hi;
    cin >> n >> lo >> hi;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << rarestInRange(a, lo, hi) << '\n';
    return 0;
}
