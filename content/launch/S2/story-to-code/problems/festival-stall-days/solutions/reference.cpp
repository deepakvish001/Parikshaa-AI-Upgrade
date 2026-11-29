#include <bits/stdc++.h>
using namespace std;

// A new array: box i holds the profit of day i, which can be negative.
vector<long long> buildProfit(const vector<long long>& cost, const vector<long long>& earn) {
    int n = cost.size();
    vector<long long> profit(n);
    for (int i = 0; i < n; i++) profit[i] = earn[i] - cost[i];
    return profit;
}

long long totalProfit(const vector<long long>& profit) {
    long long total = 0;
    for (long long x : profit) total += x;
    return total;
}

// Move only on a strictly bigger profit, so the first of tied days stays.
int bestDayIndex(const vector<long long>& profit) {
    int best = 0;
    for (int i = 1; i < (int)profit.size(); i++)
        if (profit[i] > profit[best]) best = i;
    return best;
}

// run = profit days in a row ending today. A day with profit 0 or less ends the run.
int longestRun(const vector<long long>& profit) {
    int longest = 0, run = 0;
    for (int i = 0; i < (int)profit.size(); i++) {
        if (profit[i] > 0) run++;
        else run = 0;
        longest = run > longest ? run : longest;  // viz: day
    }
    return longest;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> cost(n), earn(n);
    for (int i = 0; i < n; i++) cin >> cost[i];
    for (int i = 0; i < n; i++) cin >> earn[i];
    vector<long long> profit = buildProfit(cost, earn);
    cout << totalProfit(profit) << ' ' << bestDayIndex(profit) + 1 << ' ' << longestRun(profit) << '\n';
    return 0;
}
