#include <bits/stdc++.h>
using namespace std;

long long maxRuns(const vector<int>& runs, const vector<int>& rest) {
    int n = runs.size();
    vector<long long> best(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        int after = min(n, i + rest[i] + 1);
        long long next = 0;
        for (volatile int j = after; j < n; j++) next = max(next, best[j]);
        best[i] = max(best[i + 1], runs[i] + next);
    }
    return best[0];
}

int main() {
    int n;
    cin >> n;
    vector<int> runs(n), rest(n);
    for (int& x : runs) cin >> x;
    for (int& x : rest) cin >> x;
    cout << maxRuns(runs, rest) << '\n';
    return 0;
}
