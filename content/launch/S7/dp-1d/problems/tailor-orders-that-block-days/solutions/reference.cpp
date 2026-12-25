#include <bits/stdc++.h>
using namespace std;

long long bestPay(const vector<int>& need, const vector<int>& pay) {
    int n = need.size();
    vector<long long> best(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        best[i] = best[i + 1];
        if (i + need[i] <= n) {
            best[i] = max(best[i], pay[i] + best[i + need[i]]);  // viz: day
        }
    }
    return best[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> need(n), pay(n);
    for (int& x : need) cin >> x;
    for (int& x : pay) cin >> x;
    cout << bestPay(need, pay) << '\n';
    return 0;
}
