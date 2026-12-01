#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    long long W = 2LL * n + 1;   // both differences lie in -n..n, so (d1, d2) -> d1 * W + d2 is one-to-one
    unordered_map<long long, int> seen;   // packed (ca - cb, cb - cc) of a prefix -> how many prefixes had it
    seen.reserve(2 * n + 2);
    seen[0] = 1;
    long long ca = 0, cb = 0, cc = 0;
    long long ans = 0;   // up to about n^2 / 6: needs 64 bits
    for (int i = 0; i < n; i++) {
        if (s[i] == 'a') ca++;
        else if (s[i] == 'b') cb++;
        else cc++;
        long long key = (ca - cb) * W + (cb - cc);
        int before = 0;
        auto it = seen.find(key);
        if (it != seen.end()) before = it->second;
        if (before > 0) {
            ans += before;   // viz: found
        }
        seen[key] = before + 1;   // viz: store
    }
    cout << ans << '\n';
    return 0;
}
