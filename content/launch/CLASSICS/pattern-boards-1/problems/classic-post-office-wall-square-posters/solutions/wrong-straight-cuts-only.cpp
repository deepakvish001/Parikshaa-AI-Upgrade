#include <bits/stdc++.h>
using namespace std;

int memo[16][16];

int solve(int a, int b) {
    if (a == b) return 1;
    int& res = memo[a][b];
    if (res) return res;
    res = a * b;
    for (int k = 1; k < a; k++) res = min(res, solve(k, b) + solve(a - k, b));
    for (int k = 1; k < b; k++) res = min(res, solve(a, k) + solve(a, b - k));
    return res;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n, m;
        cin >> n >> m;
        cout << solve(n, m) << '\n';
    }
    return 0;
}
