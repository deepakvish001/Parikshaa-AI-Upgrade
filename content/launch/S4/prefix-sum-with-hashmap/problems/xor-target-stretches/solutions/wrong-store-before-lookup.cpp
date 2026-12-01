#include <bits/stdc++.h>
using namespace std;

// Bug: stores the current prefix before looking up pre ^ x. When x = 0, the lookup then finds the
// prefix just stored, which is the empty stretch i+1..i, so it counts 1 extra "stretch" per bulb.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    unordered_map<long long, long long> seen;
    seen[0] = 1;
    long long pre = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        long long v;
        cin >> v;
        pre ^= v;
        seen[pre]++;
        auto it = seen.find(pre ^ x);
        if (it != seen.end()) ans += it->second;
    }
    cout << ans << "\n";
    return 0;
}
