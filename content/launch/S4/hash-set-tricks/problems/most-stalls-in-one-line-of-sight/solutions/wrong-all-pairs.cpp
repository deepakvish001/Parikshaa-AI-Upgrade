#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every stall, checks every other stall with the cross product (same
// line) and the dot product (same side). That is n * n checks: 10^10 for 10^5 stalls.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    int best = 0;
    for (int i = 0; i < n; i++) {
        int c = 0;
        for (int j = 0; j < n; j++)
            if (x[i] * y[j] - y[i] * x[j] == 0 && x[i] * x[j] + y[i] * y[j] > 0) c++;
        best = max(best, c);
    }
    cout << best << "\n";
    return 0;
}
