#include <bits/stdc++.h>
using namespace std;

pair<int, long long> derbyPlan(long long limit, long long a, long long b, const vector<int>& kind, const vector<int>& slips) {
    vector<int> fish[2];
    for (size_t i = 0; i < kind.size(); i++) fish[kind[i] - 1].push_back(slips[i]);
    vector<long long> pre[2];
    for (int t = 0; t < 2; t++) {
        sort(fish[t].begin(), fish[t].end());
        pre[t] = {0};
        for (int s : fish[t]) pre[t].push_back(pre[t].back() + s);
    }
    int total = 0;
    long long penalty = 0;
    for (long long i = 0; i <= (long long)fish[0].size() && i * a <= limit; i++) {
        long long j = min<long long>(fish[1].size(), (limit - i * a) / b);
        long long cost = a * i * (i + 1) / 2 + j * i * a + b * j * (j + 1) / 2 + 20 * (pre[0][i] + pre[1][j]);  // viz: split
        if (i + j > total || (i + j == total && cost < penalty)) total = i + j, penalty = cost;
    }
    return {total, penalty};
}

int main() {
    int n;
    long long limit, a, b;
    cin >> n >> limit >> a >> b;
    vector<int> kind(n), slips(n);
    for (int i = 0; i < n; i++) cin >> kind[i] >> slips[i];
    auto [total, penalty] = derbyPlan(limit, a, b, kind, slips);
    cout << total << ' ' << penalty << '\n';
    return 0;
}
