#include <bits/stdc++.h>
using namespace std;

// w has k marks, c has n card numbers. Return {score, teams}.
pair<int, long long> bestTeams(int n, int k, const vector<int>& w, const vector<int>& c) {
    int size = 1 << k;
    vector<int> have(size, 0), value(size, 0);
    for (int x : c) have[x]++;
    for (int j = 0; j < k; j++) {
        int b = 1 << j;
        for (int s = 0; s < size; s += 2 * b) {  // viz: merge
            for (int i = s; i < s + b; i++) have[i] += have[i + b];
        }
        for (int i = 0; i < b; i++) value[i + b] = value[i] + w[j];
    }
    int best = 0;
    long long many = 0;
    vector<int> order(k);
    for (int j = 0; j < k; j++) order[j] = j;
    sort(order.begin(), order.end(), [&](int a, int b) { return w[a] > w[b]; });
    int pick = 0;
    for (int j : order)
        if (have[pick | 1 << j] >= 2) pick |= 1 << j;
    for (int m = pick; m < size; m = size) {
        if (have[m] < 2) continue;
        if (value[m] > best) {
            best = value[m];
            many = 0;
        }
        if (value[m] == best) many += (long long)have[m] * (have[m] - 1) / 2;
    }
    return {best, many};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> w(k), c(n);
    for (int& x : w) cin >> x;
    for (int& x : c) cin >> x;
    auto [score, teams] = bestTeams(n, k, w, c);
    cout << score << ' ' << teams << '\n';
    return 0;
}
