#include <bits/stdc++.h>
using namespace std;

// Bug: uses the slope dy / dx as a double key (and a special value for vertical wires). The sign
// question disappears, but a double keeps only about 16 digits: slopes like (t - 1) / t and
// t / (t + 1) for t near 10^9 differ by about 10^-18 and become the same double.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    unordered_set<double> slopes;
    bool vertical = false;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {
            long long dx = x[j] - x[i], dy = y[j] - y[i];
            if (dx == 0 && dy == 0) continue;
            if (dx == 0) vertical = true;
            else slopes.insert((double)dy / (double)dx + 0.0);
        }
    cout << slopes.size() + (vertical ? 1 : 0) << "\n";
    return 0;
}
