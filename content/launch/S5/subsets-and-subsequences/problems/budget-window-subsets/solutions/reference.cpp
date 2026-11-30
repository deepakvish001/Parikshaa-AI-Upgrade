#include <bits/stdc++.h>
using namespace std;

long long countWindow(const vector<long long>& prices, int i, long long total, long long low, long long high) {
    // Base case: every lot is decided; total is the cost of this one pick.
    if (i == (int)prices.size()) {
        long long hit = (low <= total && total <= high) ? 1 : 0;  // viz: leaf
        return hit;
    }
    // Leap of faith: each call counts the picks of lots i + 1 .. n - 1 that land in the window.
    // total can reach 2 * 10^10, so it is long long.
    long long skip = countWindow(prices, i + 1, total, low, high);
    long long take = countWindow(prices, i + 1, total + prices[i], low, high);
    long long both = skip + take;  // viz: back
    return both;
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
        // The empty pick has total 0 and was counted when low == 0; it is not allowed.
        if (low == 0) ways--;
        out += to_string(ways) + "\n";
    }
    cout << out;
    return 0;
}
