#include <bits/stdc++.h>
using namespace std;

// returns {cost, number of cheapest plans}
pair<int, int> repairPlans(const string& a, const string& b) {
    const long long mod = 1000000007;
    int m = b.size(), low = 0;
    long long many = 0;
    vector<int> cost(m + 1);
    vector<long long> ways(m + 1, 1);
    for (int j = 0; j <= m; j++) cost[j] = j;
    for (int i = 1; i <= (int)a.size(); i++) {
        int dc = cost[0];
        long long dw = ways[0];
        cost[0] = i;
        for (int j = 1; j <= m; j++) {
            int uc = cost[j];
            long long uw = ways[j];
            int best = dc + (a[i - 1] != b[j - 1]);
            long long total = dw;
            if (uc + 1 < best) best = uc + 1, total = uw;
            else if (uc + 1 == best) total += uw;
            int left = cost[j - 1] + 1;
            if (left < best) best = left, total = ways[j - 1];
            else if (left == best) total += ways[j - 1];
            cost[j] = best;
            ways[j] = total % mod;
            dc = uc;
            dw = uw;
        }
        low = cost[m], many = ways[m];  // viz: row
    }
    return {low, (int)many};
}

int main() {
    string a, b;
    cin >> a >> b;
    auto [cost, count] = repairPlans(a, b);
    cout << cost << ' ' << count << '\n';
    return 0;
}
