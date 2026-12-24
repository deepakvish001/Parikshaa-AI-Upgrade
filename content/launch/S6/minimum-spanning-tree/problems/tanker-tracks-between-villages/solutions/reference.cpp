#include <bits/stdc++.h>
using namespace std;

// x[i], y[i] is the point of village i. Return the smallest total cost.
long long trackCost(int n, const vector<int>& x, const vector<int>& y) {
    vector<int> best(n, 1000000000);
    vector<bool> done(n, false);
    best[0] = 0;
    long long total = 0;
    for (int step = 0; step < n; step++) {
        int near = -1;
        for (int i = 0; i < n; i++)
            if (!done[i] && (near < 0 || best[i] < best[near])) near = i;
        total += best[near];  // viz: add
        done[near] = true;
        for (int i = 0; i < n; i++)
            if (!done[i]) best[i] = std::min(best[i], std::max(abs(x[i] - x[near]), abs(y[i] - y[near])));
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << trackCost(n, x, y) << '\n';
    return 0;
}
