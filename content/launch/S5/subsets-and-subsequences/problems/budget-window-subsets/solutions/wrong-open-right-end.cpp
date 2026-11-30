#include <bits/stdc++.h>
using namespace std;

long long countWindow(const vector<long long>& prices, int i, long long total, long long low, long long high) {
    if (i == (int)prices.size()) {
        // Wrong: total < high leaves out picks that cost exactly R,
        // but the window [L, R] includes both ends.
        return (low <= total && total < high) ? 1 : 0;
    }
    long long skip = countWindow(prices, i + 1, total, low, high);
    long long take = countWindow(prices, i + 1, total + prices[i], low, high);
    return skip + take;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long low, high;
        cin >> n >> low >> high;
        vector<long long> prices(n);
        for (auto& p : prices) cin >> p;
        long long ways = countWindow(prices, 0, 0, low, high);
        if (low == 0) ways--;
        out += to_string(ways) + "\n";
    }
    cout << out;
    return 0;
}
