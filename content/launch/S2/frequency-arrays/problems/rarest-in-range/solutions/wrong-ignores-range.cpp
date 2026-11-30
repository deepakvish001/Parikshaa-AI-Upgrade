#include <bits/stdc++.h>
using namespace std;

// Wrong: it walks every code from 1 to the largest code, not only the shelf lo .. hi.
// A rare code from another shelf can win.
int rarestInRange(const vector<int>& a, int lo, int hi) {
    int top = 0;
    for (int x : a)
        if (x > top) top = x;
    vector<int> cnt(top + 1, 0);
    for (int x : a) cnt[x]++;
    int best = -1;
    for (int v = 1; v <= top; v++) {
        if (cnt[v] > 0 && (best == -1 || cnt[v] < cnt[best])) best = v;
    }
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
