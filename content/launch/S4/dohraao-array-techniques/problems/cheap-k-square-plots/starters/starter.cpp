#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    long long S;
    cin >> n >> m >> k >> S;
    vector<vector<long long>> a(n, vector<long long>(m));   // a[i][j], 0-based
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> a[i][j];
    long long count = 0;
    // TODO: count the k x k squares whose total rent is at most S
    cout << count << '\n';
    return 0;
}
