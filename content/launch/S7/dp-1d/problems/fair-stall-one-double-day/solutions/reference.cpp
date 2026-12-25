#include <bits/stdc++.h>
using namespace std;

long long bestRun(const vector<int>& profit) {
    const long long low = -1000000000000000000LL;
    long long plain = low, used = low, best = low;
    for (long long p : profit) {
        used = max({2 * p, plain + 2 * p, used + p});
        plain = max(p, plain + p);
        best = max({best, plain, used});  // viz: day
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> profit(n);
    for (int& x : profit) cin >> x;
    cout << bestRun(profit) << '\n';
    return 0;
}
