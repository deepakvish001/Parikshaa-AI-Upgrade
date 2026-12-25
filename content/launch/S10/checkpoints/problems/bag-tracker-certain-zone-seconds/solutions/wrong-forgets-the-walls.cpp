#include <bits/stdc++.h>
using namespace std;

// log[i] is 0 for a missed second. Return the number of certain seconds, or -1.
int certainSeconds(int n, int m, const vector<int>& log) {
    vector<int> low(n), high(n);
    for (int i = 0; i < n; i++) {
        low[i] = log[i] ? log[i] : -1000000000;
        high[i] = log[i] ? log[i] : 2000000000;
    }
    for (int i = 1; i < n; i++) {
        low[i] = std::max(low[i], low[i - 1] - 1);
        high[i] = std::min(high[i], high[i - 1] + 1);
    }
    int certain = 0;
    for (int i = n - 1; i >= 0; i--) {
        if (i + 1 < n) {
            low[i] = std::max(low[i], low[i + 1] - 1);
            high[i] = std::min(high[i], high[i + 1] + 1);
        }
        if (low[i] > high[i]) return -1;
        certain += low[i] == high[i];  // viz: back
    }
    return certain;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> log(n);
    for (auto& x : log) cin >> x;
    cout << certainSeconds(n, m, log) << '\n';
    return 0;
}
