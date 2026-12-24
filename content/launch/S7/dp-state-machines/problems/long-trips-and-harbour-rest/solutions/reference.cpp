#include <bits/stdc++.h>
using namespace std;

long long bestHaul(int n, int m, int r, const vector<int>& catches) {
    vector<long long> pre(n + 1, 0), best(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + catches[i];
    long long start = -1000000000000000LL;
    for (int i = 1; i <= n; i++) {
        best[i] = best[i - 1];
        int j = i - m;
        if (j >= 0) {
            start = max(start, best[max(0, j - r)] - pre[j]);
            best[i] = max(best[i], start + pre[i]);  // viz: end
        }
    }
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, r;
    cin >> n >> m >> r;
    vector<int> catches(n);
    for (int& v : catches) cin >> v;
    cout << bestHaul(n, m, r, catches) << '\n';
    return 0;
}
