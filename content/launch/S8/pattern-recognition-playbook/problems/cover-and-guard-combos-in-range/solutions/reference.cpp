#include <bits/stdc++.h>
using namespace std;

long long countCombos(int lo, int hi, const vector<int>& coverModel, const vector<int>& coverPrice,
                      const vector<int>& guardModel, const vector<int>& guardPrice) {
    vector<vector<int>> guards(1001);
    for (size_t i = 0; i < guardModel.size(); i++) guards[guardModel[i]].push_back(guardPrice[i]);
    for (auto& g : guards) sort(g.begin(), g.end());
    vector<pair<int, int>> covers;
    for (size_t i = 0; i < coverModel.size(); i++) covers.push_back({coverModel[i], coverPrice[i]});
    sort(covers.begin(), covers.end());
    long long total = 0;
    int upper = 0, lower = 0, last = 0;
    for (auto [model, x] : covers) {
        const vector<int>& prices = guards[model];
        if (model != last) {
            upper = lower = prices.size();
            last = model;
        }
        while (upper > 0 && x + prices[upper - 1] > hi) upper--;
        while (lower > 0 && x + prices[lower - 1] >= lo) lower--;
        total += upper - lower;  // viz: count
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, lo, hi;
    cin >> n >> m >> lo >> hi;
    vector<int> a(n), b(n), c(m), d(m);
    for (int& v : a) cin >> v;
    for (int& v : b) cin >> v;
    for (int& v : c) cin >> v;
    for (int& v : d) cin >> v;
    cout << countCombos(lo, hi, a, b, c, d) << '\n';
    return 0;
}
