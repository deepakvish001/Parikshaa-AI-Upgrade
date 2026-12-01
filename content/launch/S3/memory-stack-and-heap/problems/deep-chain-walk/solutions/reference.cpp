#include <bits/stdc++.h>
using namespace std;

// p_i < i, so when we reach node i its parent's depth is already known.
// One loop, no recursion: the stack never grows, even on a chain of 10^5 nodes.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> par(n + 1, 0), depth(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> par[i];
    depth[1] = 0;                                  // viz: root
    for (int i = 2; i <= n; i++) {
        depth[i] = depth[par[i]] + 1;              // viz: step
    }
    string out;
    for (int i = 1; i <= n; i++) {
        out += to_string(depth[i]);
        out += (i == n ? '\n' : ' ');
    }
    cout << out;
    return 0;
}
