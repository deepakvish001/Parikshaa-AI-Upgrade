#include <bits/stdc++.h>
using namespace std;

// Switches heads correctly, but compares the station codes instead of the station numbers,
// so two different stations with the same code look like the junction.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, a, b;
        cin >> n >> a >> b;
        vector<int> val(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> val[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        int pa = a, pb = b;
        while (!(pa == 0 && pb == 0) && val[pa] != val[pb]) {
            pa = (pa != 0) ? nxt[pa] : b;
            pb = (pb != 0) ? nxt[pb] : a;
        }
        out += to_string(pa == 0 ? -1 : pa) + "\n";
    }
    cout << out;
    return 0;
}
