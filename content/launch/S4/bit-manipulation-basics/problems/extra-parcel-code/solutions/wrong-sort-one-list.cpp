#include <bits/stdc++.h>
using namespace std;

// Mistake: sorts the morning list but forgets to sort the evening list, then walks both and
// prints the first evening code that does not match. With the evening list still shuffled,
// the first mismatch is usually not the extra code.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), b(n + 1);
    for (auto& v : a) cin >> v;
    for (auto& v : b) cin >> v;
    sort(a.begin(), a.end());
    long long ans = b[n];
    for (int k = 0; k < n; k++) {
        if (a[k] != b[k]) {
            ans = b[k];
            break;
        }
    }
    cout << ans << "\n";
    return 0;
}
