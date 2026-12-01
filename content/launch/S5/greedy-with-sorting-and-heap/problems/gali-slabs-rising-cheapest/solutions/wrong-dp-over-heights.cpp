#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): a correct DP over the target heights. Only heights from the input are
// tried, but with 10^5 different heights that is 10^5 * 10^5 = 10^10 steps.
long long cheapestCost(const vector<long long>& a) {
    vector<long long> vals(a);
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int m = vals.size();
    vector<long long> best(m), cur(m);
    for (int j = 0; j < m; j++) best[j] = llabs(a[0] - vals[j]);
    for (int j = 1; j < m; j++) best[j] = min(best[j], best[j - 1]);
    for (size_t i = 1; i < a.size(); i++) {
        for (int j = 0; j < m; j++) cur[j] = best[j] + llabs(a[i] - vals[j]);
        for (int j = 1; j < m; j++) cur[j] = min(cur[j], cur[j - 1]);
        swap(best, cur);
    }
    return best[m - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        out += to_string(cheapestCost(a));
        out += '\n';
    }
    cout << out;
    return 0;
}
