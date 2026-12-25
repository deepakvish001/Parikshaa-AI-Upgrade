#include <bits/stdc++.h>
using namespace std;

// Return the smallest starting cash when at most one person may move to the front.
long long smallestCash(const vector<long long>& x) {
    int n = x.size();
    vector<long long> total(n + 1, 0);
    for (int i = 0; i < n; i++) total[i + 1] = (int)(total[i] + x[i]);
    vector<long long> after = total;
    for (int i = n - 1; i >= 0; i--) after[i] = std::min(after[i], after[i + 1]);
    long long best = after[0], before = 0;
    for (int j = 1; j <= n; j++) {
        long long low = std::min(x[j - 1] + before, after[j]);  // viz: move
        best = std::max(best, low);
        before = std::min(before, total[j]);
    }
    return std::max(0LL, -best);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    cout << smallestCash(x) << '\n';
    return 0;
}
