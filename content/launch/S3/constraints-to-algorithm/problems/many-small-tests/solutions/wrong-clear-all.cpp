#include <bits/stdc++.h>
using namespace std;

// Bug: wipes the whole table of 10^6 + 1 ints before every van. That is 4 MB of memory
// per van; with t = 10^5 vans it is 4 * 10^11 bytes, even though the vans hold only
// 10^5 parcels in all.
static int seen[1000001];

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
        int count = 0;
        for (int i = 0; i < n; i++) {
            int v;
            cin >> v;
            if (!seen[v]) {
                seen[v] = 1;
                count++;
            }
        }
        out += to_string(count);
        out += '\n';
    }
    cout << out;
    return 0;
}
