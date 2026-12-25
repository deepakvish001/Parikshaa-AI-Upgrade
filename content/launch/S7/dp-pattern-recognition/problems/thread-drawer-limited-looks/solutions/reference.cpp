#include <bits/stdc++.h>
using namespace std;

long long fewestLooks(const vector<int>& freq, int h) {
    int n = freq.size();
    const long long FAR = 1000000000000LL;
    vector<long long> total(n + 1, 0);
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + freq[i];
    vector<vector<long long>> best(n + 1, vector<long long>(n + 1, FAR));
    for (int l = 0; l <= n; l++)
        for (int r = 0; r <= l; r++) best[l][r] = 0;
    for (int depth = 1; depth <= h; depth++) {
        auto now = best;
        for (int length = 1; length <= n; length++) {
            int stop = n - length + 1;  // viz: len
            for (int l = 0; l < stop; l++) {
                int r = l + length;
                long long side = FAR;
                for (int m = l; m < r; m++) side = min(side, best[l][m] + best[m + 1][r]);
                now[l][r] = min(FAR, side + total[r] - total[l]);
            }
        }
        best = now;
    }
    return best[0][n] < FAR ? best[0][n] : -1;
}

int main() {
    int n, h;
    cin >> n >> h;
    vector<int> freq(n);
    for (int& x : freq) cin >> x;
    cout << fewestLooks(freq, h) << '\n';
    return 0;
}
