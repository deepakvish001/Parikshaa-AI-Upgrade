#include <bits/stdc++.h>
using namespace std;

long long bestBlend(int n, int k, long long s, const vector<vector<long long>>& w) {
    int mid = (n - 1) / 2;
    vector<vector<long long>> cols(k, vector<long long>(n));
    long long total = 0, need = s;
    for (int j = 0; j < k; j++) {
        for (int i = 0; i < n; i++) cols[j][i] = w[i][j];
        sort(cols[j].begin(), cols[j].end());
        long long middle = cols[j][mid];  // viz: median
        for (long long v : cols[j]) total += llabs(v - middle);
        need -= middle;
    }
    int step = need > 0 ? 1 : -1;
    need = llabs(need);
    int rank = mid;
    while (need > 0) {
        long long room = 0;
        for (int j = 0; j < k; j++) room += llabs(cols[j][rank + step] - cols[j][rank]);
        long long price = step > 0 ? 2 * rank + 2 - n : n - 2 * rank;
        long long used = min(room, need);
        total += used * price;  // viz: move
        need -= used;
        rank += step;
    }
    return (int)total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long s;
    cin >> n >> k >> s;
    vector<vector<long long>> w(n, vector<long long>(k));
    for (auto& row : w)
        for (auto& v : row) cin >> v;
    cout << bestBlend(n, k, s, w) << '\n';
    return 0;
}
