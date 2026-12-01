#include <bits/stdc++.h>
using namespace std;

// No children lists at all: only an alive flag. Closing v marks v, then sweeps every later record
// and closes it if its parent is closed (parents have smaller ids, so 1 sweep is enough). The 2
// queries also look at every record. Correct, but O(n) per order: 10^5 records and 10^5 orders.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> par(n + 1);
    vector<char> alive(n + 1, 1);
    for (int i = 1; i <= n; i++) cin >> par[i];
    string out;
    while (m--) {
        int t, v;
        cin >> t;
        long long res = 0;
        if (t == 2) {
            for (int i = 1; i <= n; i++) res += alive[i];
        } else {
            cin >> v;
            if (t == 3) {
                for (int i = v + 1; i <= n; i++) res += (alive[i] && par[i] == v);
            } else if (alive[v]) {
                alive[v] = 0;
                res = 1;
                for (int i = v + 1; i <= n; i++)
                    if (alive[i] && par[i] != 0 && !alive[par[i]]) {
                        alive[i] = 0;
                        res++;
                    }
            }
        }
        out += to_string(res) + '\n';
    }
    cout << out;
    return 0;
}
