#include <bits/stdc++.h>
using namespace std;

int main() {
    int r, c;
    scanf("%d %d", &r, &c);
    vector<vector<int>> a(r, vector<int>(c)), w = a;
    vector<int> values;
    for (auto& row : a)
        for (int& x : row) {
            scanf("%d", &x);
            values.push_back(x);
        }
    for (auto& row : w)
        for (int& x : row) scanf("%d", &x);
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    long long cost = 0;
    vector<int> low(c + 1);
    for (size_t k = 0; k + 1 < values.size(); k++) {
        fill(low.begin(), low.end(), 0);
        for (int i = r - 1; i >= 0; i--) {
            int total = 0;
            for (int j = 0; j < c; j++)
                if (a[i][j] <= values[k]) total += w[i][j];
            int best = INT_MAX;
            for (int j = 0; j <= c; j++) {
                best = min(best, total + low[j]);
                low[j] = best;
                if (j < c) total += a[i][j] > values[k] ? w[i][j] : -w[i][j];
            }
        }
        cost += (long long)low[c] * (values[k + 1] - values[k]);
    }
    printf("%lld\n", cost);
    return 0;
}
