#include <bits/stdc++.h>
using namespace std;

// Bug: packs the 2 differences as d1 * 1000 + d2. When |d2| reaches 500 or more, 2 different
// pairs share 1 key, e.g. (0, 0) and (1, -1000), and false stretches are counted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    unordered_map<long long, int> seen;
    seen[0] = 1;
    long long ca = 0, cb = 0, cc = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == 'a') ca++;
        else if (s[i] == 'b') cb++;
        else cc++;
        long long key = (ca - cb) * 1000 + (cb - cc);
        ans += seen[key];
        seen[key]++;
    }
    cout << ans << '\n';
    return 0;
}
