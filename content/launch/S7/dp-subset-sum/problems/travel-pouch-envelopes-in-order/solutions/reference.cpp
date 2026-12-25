#include <bits/stdc++.h>
using namespace std;

// Return the number of valid put/take plans that end with t, modulo 1000000007.
long long pouchWays(int n, int c, int t, const vector<int>& w) {
    vector<long long> ways(c + 1, 0);
    ways[0] = 1;
    for (int x : w) {
        vector<long long> nxt(c + 1, 0);
        for (int v = 0; v <= c; v++) {
            if (v >= x) nxt[v] = ways[v - x];
            if (v + x <= c) nxt[v] = (nxt[v] + ways[v + x]) % 1000000007;
        }
        ways = nxt;  // viz: day
    }
    return ways[t];
}

int main() {
    int n, c, t;
    cin >> n >> c >> t;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << pouchWays(n, c, t, w) << '\n';
    return 0;
}
