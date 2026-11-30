#include <bits/stdc++.h>
using namespace std;

// Return a new array: box i holds the profit of day i (earn - cost, can be negative).
vector<long long> buildProfit(const vector<long long>& cost, const vector<long long>& earn) {
    int n = cost.size();
    vector<long long> profit(n);
    // TODO: your code here
    return profit;
}

// Return the sum of all profits.
long long totalProfit(const vector<long long>& profit) {
    // TODO: your code here
    return 0;
}

// Return the index of the largest profit. On a tie, the first such day.
int bestDayIndex(const vector<long long>& profit) {
    // TODO: your code here
    return 0;
}

// Return the length of the longest run of days in a row with profit > 0.
int longestRun(const vector<long long>& profit) {
    // TODO: your code here
    return 0;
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
