#include <bits/stdc++.h>
using namespace std;

long long cheapestPasses(const vector<int>& days, const vector<int>& lengths, const vector<int>& prices) {
    int n = days.size(), k = lengths.size();
    vector<long long> money(n + 1, 0);
    vector<int> first(k, 0);
    for (int i = 0; i < n; i++) {
        long long best = 1000000000000000000LL;
        for (int j = 0; j < k; j++) {
            first[j] = 0;
            for (int t = 0; t < i; t++)
                if (days[t] <= days[i] - lengths[j]) first[j]++;
            best = min(best, money[first[j]] + prices[j]);
        }
        money[i + 1] = best;  // viz: day
    }
    return money[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> lengths(k), prices(k);
    for (int j = 0; j < k; j++) cin >> lengths[j] >> prices[j];
    vector<int> days(n);
    for (int& x : days) cin >> x;
    cout << cheapestPasses(days, lengths, prices) << '\n';
    return 0;
}
