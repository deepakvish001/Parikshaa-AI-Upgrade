#include <bits/stdc++.h>
using namespace std;

const int MAXV = 1000;
int cnt[MAXV + 1];  // one count array for every round: global, starts at 0

// Count the values of this round. A box that reaches 2 means a repeat.
// Before returning, set back to 0 only the boxes this round used.
bool allDistinct(const vector<int>& a) {
    bool ok = true;
    for (int i = 0; i < (int)a.size(); i++) {
        int x = a[i];
        cnt[x]++;
        int times = cnt[x];  // viz: count
        if (times == 2) ok = false;
    }
    for (int x : a) cnt[x] = 0;
    return ok;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        out += allDistinct(a) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
