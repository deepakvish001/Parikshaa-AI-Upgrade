#include <bits/stdc++.h>
using namespace std;

int leastEffort(int k, const vector<int>& h) {
    int n = h.size();
    vector<int> effort(n, 0);
    for (int i = 1; i < n; i++) {
        int best = INT_MAX;
        for (int j = i - 1; j >= 0 && j >= i - (k > 1 ? k - 1 : 1); j--) best = min(best, effort[j] + abs(h[i] - h[j]));
        effort[i] = best;  // viz: camp
    }
    return effort[n - 1];
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << leastEffort(k, h) << '\n';
    return 0;
}
