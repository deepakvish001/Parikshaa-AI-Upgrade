#include <bits/stdc++.h>
using namespace std;

// The contest template: fast I/O, 1 answer per order, all answers joined in 1 string.
// Never erase from a container while a range-for walks it, and prefer your own stack to recursion.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> par(n + 1);
    for (int i = 1; i <= n; i++) cin >> par[i];
    string out;
    while (m--) {
        int t, v = 0;
        cin >> t;
        if (t != 2) cin >> v;
        long long res = 0;  // TODO: answer order t (1: close v, 2: open records, 3: open children of v)
        out += to_string(res);
        out += '\n';
    }
    cout << out;
    return 0;
}
