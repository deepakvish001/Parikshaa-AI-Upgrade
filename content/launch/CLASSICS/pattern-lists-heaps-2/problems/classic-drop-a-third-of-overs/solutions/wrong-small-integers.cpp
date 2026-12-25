#include <bits/stdc++.h>
using namespace std;

// runs has 3n numbers. Return the smallest early sum minus late sum.
long long minDifference(int n, const vector<int>& runs) {
    vector<int> left(3 * n, 0);
    priority_queue<int> low(runs.begin(), runs.begin() + n);
    int total = 0;
    for (int i = 0; i < n; i++) total += runs[i];
    left[n - 1] = total;
    for (int i = n; i < 2 * n; i++) {
        low.push(runs[i]);
        total += runs[i] - low.top();  // viz: left
        low.pop();
        left[i] = total;
    }
    priority_queue<int, vector<int>, greater<int>> high(runs.begin() + 2 * n, runs.end());
    int late = 0;
    for (int i = 2 * n; i < 3 * n; i++) late += runs[i];
    long long best = (int)(left[2 * n - 1] - late);
    for (int i = 2 * n - 1; i >= n; i--) {
        high.push(runs[i]);
        late += runs[i] - high.top();  // viz: right
        high.pop();
        best = min(best, (long long)(left[i - 1] - late));
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> runs(3 * n);
    for (int& x : runs) cin >> x;
    cout << minDifference(n, runs) << '\n';
    return 0;
}
