#include <bits/stdc++.h>
using namespace std;

vector<int> seatBenches(int k, const vector<int>& branch) {
    int n = branch.size();
    vector<pair<int, int>> order(n);
    for (int i = 0; i < n; i++) order[i] = {branch[i], i};
    sort(order.begin(), order.end());
    int biggest = 0, run = 0;
    for (int p = 0; p < n; p++) {
        run = (p > 0 && order[p].first == order[p - 1].first) ? run + 1 : 1;
        biggest = std::max(biggest, run);
    }
    int b = std::max(biggest, (n + k - 1) / k);
    vector<int> bench(n);
    for (int p = 0; p < n; p++) {
        bench[order[p].second] = p % b + 1;  // viz: deal
    }
    return bench;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> branch(n);
    for (int& x : branch) cin >> x;
    vector<int> bench = seatBenches(k, branch);
    cout << *max_element(bench.begin(), bench.end()) << '\n';
    for (int i = 0; i < n; i++) cout << bench[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
