#include <bits/stdc++.h>
using namespace std;

// Return the k-th largest value over all mixes, the empty one included.
long long kthLargestSum(const vector<int>& profit, int k) {
    long long best = 0;
    vector<long long> cost;
    for (int x : profit) {
        if (x > 0) best += x;
        cost.push_back(abs(x));
    }
    sort(cost.begin(), cost.end());
    long long loss = 0;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> waiting;
    waiting.push({cost[0], 0});
    for (int step = 1; step < k; step++) {
        auto [value, i] = waiting.top();
        waiting.pop();
        loss = value;  // viz: take
        if (i + 1 < (int)cost.size()) {
            waiting.push({value + cost[i + 1], i + 1});  // viz: grow
            waiting.push({value + cost[i + 1] - cost[i], i + 1});
        }
    }
    return best - loss;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> profit(n);
    for (int& x : profit) cin >> x;
    cout << kthLargestSum(profit, k) << '\n';
    return 0;
}
