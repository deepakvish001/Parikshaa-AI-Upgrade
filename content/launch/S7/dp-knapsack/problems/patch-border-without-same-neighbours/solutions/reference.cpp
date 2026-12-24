#include <bits/stdc++.h>
using namespace std;

int countBorders(int n, int L, const vector<int>& len) {
    const int MOD = 1000000007;
    vector<vector<int>> ending(L + 1, vector<int>(n, 0));
    vector<int> total(L + 1, 0);
    for (int t = 1; t <= L; t++) {
        long long sum = 0;
        for (int i = 0; i < n; i++) {
            if (len[i] == t) ending[t][i] = 1;
            else if (len[i] < t) ending[t][i] = (total[t - len[i]] - ending[t - len[i]][i] + MOD) % MOD;
            sum += ending[t][i];
        }
        total[t] = sum % MOD;  // viz: length
    }
    return total[L];
}

int main() {
    int n, L;
    cin >> n >> L;
    vector<int> len(n);
    for (int& x : len) cin >> x;
    cout << countBorders(n, L, len) << '\n';
    return 0;
}
