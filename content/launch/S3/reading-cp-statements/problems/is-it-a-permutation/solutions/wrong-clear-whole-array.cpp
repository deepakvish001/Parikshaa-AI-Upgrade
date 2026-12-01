#include <bits/stdc++.h>
using namespace std;

// Bug: the seen-array is sized by the value limit (10^7) and cleared in full with memset
// at the start of every test. The answer is right, but 10^4 tests clear 4 * 10^7 bytes
// each: 4 * 10^11 bytes of writes, far too slow.
static int seen[10000001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        memset(seen, 0, sizeof seen);
        int n;
        cin >> n;
        bool ok = true;
        for (int i = 0; i < n; i++) {
            int v;
            cin >> v;
            if (v > n || seen[v]) ok = false;
            seen[v] = 1;
        }
        out += ok ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
