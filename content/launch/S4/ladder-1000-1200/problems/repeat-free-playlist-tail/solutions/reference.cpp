#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        // What stays is a tail a[k..n-1]. Walk from the end; the tail grows until a song repeats.
        set<long long> kept;  // a fresh set for every case
        int cut = 0;
        for (int i = n - 1; i >= 0; i--) {
            if (kept.count(a[i])) {
                cut = i + 1;  // a[0..i] must go: i + 1 songs
                break;
            }
            kept.insert(a[i]);  // viz: scan
        }
        cout << cut << "\n";  // viz: answer
    }
    return 0;
}
