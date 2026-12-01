#include <bits/stdc++.h>
using namespace std;

// Worked example 1: pick/skip + a bound. Choose some items so that the
// total cost is as big as possible but not above the budget.
vector<int> cost;
vector<int> suffixSum;   // suffixSum[i] = cost[i] + ... + cost[n-1]
int budget, best;
long long calls;

void search(int i, int sum, bool useBound) {
    calls++;
    best = max(best, sum);
    if (i == (int)cost.size()) return;
    // Bound: even taking every item left cannot beat best, so cut.
    if (useBound && sum + suffixSum[i] <= best) return;
    if (sum + cost[i] <= budget) search(i + 1, sum + cost[i], useBound); // pick
    search(i + 1, sum, useBound);                                        // skip
}

int solve(const vector<int>& items, int b, bool useBound) {
    cost = items;
    sort(cost.rbegin(), cost.rend());   // big items first: best grows fast
    int n = cost.size();
    suffixSum.assign(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) suffixSum[i] = suffixSum[i + 1] + cost[i];
    budget = b; best = 0; calls = 0;
    search(0, 0, useBound);
    return best;
}

int main() {
    vector<int> small = {7, 3, 12, 5, 9};
    cout << "budget 20: best " << solve(small, 20, true) << "\n";
    cout << "budget 6: best " << solve(small, 6, true) << "\n";
    vector<int> big;
    for (int i = 1; i <= 20; i++) big.push_back(i * 37 % 101 + 10);
    int a = solve(big, 500, false);
    long long plain = calls;
    int b = solve(big, 500, true);
    cout << "20 items, budget 500: best " << a << " and " << b << "\n";
    cout << "calls without bound " << plain << ", with bound " << calls << "\n";
    return 0;
}
