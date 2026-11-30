#include <bits/stdc++.h>
using namespace std;

int cnt[101];   // values are 1..100

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (int i = 0; i < n; i++) {
            cin >> a[i];
            cnt[a[i]]++;
        }
        // Most common value (smallest on a tie), then the array in reverse.
        int best = a[0];
        for (int v = 1; v <= 100; v++)
            if (cnt[v] > cnt[best]) best = v;
            else if (cnt[v] == cnt[best] && v < best) best = v;
        cout << best << ':';
        for (int i = n - 1; i >= 0; i--) cout << ' ' << a[i];
        cout << '\n';
        for (int x : a) cnt[x] = 0;   // reset for the next test
    }
    return 0;
}
