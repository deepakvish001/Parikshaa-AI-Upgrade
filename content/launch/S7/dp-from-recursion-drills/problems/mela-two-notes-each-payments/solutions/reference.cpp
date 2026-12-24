#include <bits/stdc++.h>
using namespace std;

int payWays(const vector<int>& values, int amount) {
    vector<long long> ways(amount + 1, 0);
    ways[0] = 1;
    for (int v : values) {
        for (int s = amount; s >= v; s--) {  // viz: token
            long long total = ways[s] + ways[s - v];
            if (s >= 2 * v) total += ways[s - 2 * v];
            ways[s] = total % 1000000007;
        }
    }
    return ways[amount];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, amount;
    cin >> n >> amount;
    vector<int> values(n);
    for (int& v : values) cin >> v;
    cout << payWays(values, amount) << '\n';
    return 0;
}
