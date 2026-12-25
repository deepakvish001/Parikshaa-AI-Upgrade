#include <bits/stdc++.h>
using namespace std;

// p[i] of the t[i] students of class i pass. Return the best average rate.
double bestAverage(vector<int>& p, vector<int>& t, int m) {
    auto gain = [&](int i) {
        return (double)(t[i] - p[i]) / ((double)t[i] * (t[i] + 1));
    };
    priority_queue<pair<double, int>> heap;
    for (int i = 0; i < (int)p.size(); i++) heap.push({gain(i), i});
    for (int k = 0; k < m; k++) {
        int i = heap.top().second;
        heap.pop();
        p[i]++, t[i]++;  // viz: join
        heap.push({gain(i), i});
    }
    double sum = 0;
    for (int i = 0; i < (int)p.size(); i++) sum += (double)p[i] / t[i];
    return sum / p.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> p(n), t(n);
    for (int i = 0; i < n; i++) cin >> p[i] >> t[i];
    printf("%.6f\n", bestAverage(p, t, m));
    return 0;
}
