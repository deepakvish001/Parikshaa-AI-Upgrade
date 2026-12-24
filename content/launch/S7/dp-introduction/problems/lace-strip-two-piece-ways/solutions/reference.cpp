#include <bits/stdc++.h>
using namespace std;

int laceWays(int n) {
    vector<long long> ways(n + 1, 1);
    for (int length = 2; length <= n; length++) {
        ways[length] = (ways[length - 1] + ways[length - 2]) % 1000000007;  // viz: add
    }
    return ways[n];
}

int main() {
    int n;
    cin >> n;
    cout << laceWays(n) << '\n';
    return 0;
}
