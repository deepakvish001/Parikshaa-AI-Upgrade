#include <bits/stdc++.h>
using namespace std;

// Wrong: never sets the count array back to 0. The counts of earlier rounds stay in
// the boxes, so a later round that reuses a value looks like it has a repeat.
int cnt[1001];

bool allDistinct(const vector<int>& a) {
    bool ok = true;
    for (int x : a) {
        cnt[x]++;
        if (cnt[x] >= 2) ok = false;
    }
    return ok;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        cout << (allDistinct(a) ? "YES" : "NO") << '\n';
    }
    return 0;
}
