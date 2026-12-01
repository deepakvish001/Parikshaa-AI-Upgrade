#include <bits/stdc++.h>
using namespace std;

// Try every player as the LEAST fit member of the squad. Going from the fittest player down,
// everyone seen so far is at least as fit, so the best squad is the (up to) k largest runs among them.
// A min-heap of size k keeps those runs: its top is the weakest one, the first to leave.
long long strongestSquad(const vector<long long>& runs, const vector<long long>& fit, int k) {
    int n = runs.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return fit[a] > fit[b]; });
    priority_queue<long long, vector<long long>, greater<long long>> heap;
    long long total = 0, best = 0;
    for (int i : order) {
        heap.push(runs[i]);
        total += runs[i];
        if ((int)heap.size() > k) {
            total -= heap.top();
            heap.pop();  // viz: drop
        }
        best = max(best, total * fit[i]);  // viz: score
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<long long> runs(n), fit(n);
        for (int i = 0; i < n; i++) cin >> runs[i] >> fit[i];
        out += to_string(strongestSquad(runs, fit, k)) + "\n";
    }
    cout << out;
    return 0;
}
