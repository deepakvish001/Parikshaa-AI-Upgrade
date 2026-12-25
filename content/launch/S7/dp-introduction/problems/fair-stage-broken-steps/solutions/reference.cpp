#include <bits/stdc++.h>
using namespace std;

int stageWays(int n, const vector<int>& broken) {
    vector<char> bad(n + 1, 0);
    for (int step : broken) bad[step] = 1;
    vector<long long> ways(n + 1, 0);
    ways[0] = 1;
    for (int step = 1; step <= n; step++) {
        if (bad[step]) continue;
        for (int back = 1; back <= 3 && back <= step; back++) ways[step] += ways[step - back];
        ways[step] %= 1000000007;  // viz: fill
    }
    return ways[n];
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> broken(m);
    for (int& x : broken) cin >> x;
    cout << stageWays(n, broken) << '\n';
    return 0;
}
