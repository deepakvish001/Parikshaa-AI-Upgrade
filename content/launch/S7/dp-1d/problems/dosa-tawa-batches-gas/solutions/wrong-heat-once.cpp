#include <bits/stdc++.h>
using namespace std;

long long leastMinutes(const vector<int>& t, int k, int c) {
    int n = t.size();
    vector<long long> best(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        int slow = 0;
        long long low = LLONG_MAX;
        for (int j = i - 1; j >= 0 && j >= i - k; j--) {
            slow = max(slow, t[j]);
            low = min(low, best[j] + slow);
        }
        best[i] = i == 1 ? low + c : low;  // viz: order
    }
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, c;
    cin >> n >> k >> c;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    cout << leastMinutes(t, k, c) << '\n';
    return 0;
}
