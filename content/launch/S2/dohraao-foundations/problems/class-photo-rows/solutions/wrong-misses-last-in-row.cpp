#include <bits/stdc++.h>
using namespace std;

// Wrong: the inner loop stops at start + k - 1, one too early, so the last student of every full row is never compared.
int main() {
    int n, k;
    cin >> n >> k;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    for (int start = 0; start < n; start += k) {
        int best = h[start];
        for (int j = start + 1; j < min(start + k - 1, n); j++)
            if (h[j] > best) best = h[j];
        if (start > 0) cout << ' ';
        cout << best;
    }
    cout << '\n';
    return 0;
}
