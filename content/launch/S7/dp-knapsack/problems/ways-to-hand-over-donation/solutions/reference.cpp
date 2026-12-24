#include <bits/stdc++.h>
using namespace std;

int countWays(int n, int x, const vector<int>& note) {
    const int mod = 1000000007;
    vector<int> ways(x + 1, 0);
    ways[0] = 1;
    for (int v : note) {
        for (int s = v; s <= x; s++) ways[s] = (ways[s] + ways[s - v]) % mod;
        int now = ways[x];  // viz: value
        (void)now;
    }
    return ways[x];
}

int main() {
    int n, x;
    cin >> n >> x;
    vector<int> note(n);
    for (int& v : note) cin >> v;
    cout << countWays(n, x, note) << '\n';
    return 0;
}
