#include <bits/stdc++.h>
using namespace std;

long long bestProfit(const vector<int>& earn, int L, int g, int c) {
    int n = earn.size();
    vector<long long> total(n + 1, 0), best(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        total[i] = total[i - 1] + earn[i - 1];
        best[i] = best[i - 1];
        if (i >= L) {
            long long job = total[i] - total[i - L] - c + best[max(0, i - L - g)];
            best[i] = max(best[i], job);  // viz: day
        }
    }
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L, g, c;
    cin >> n >> L >> g >> c;
    vector<int> earn(n);
    for (int& x : earn) cin >> x;
    cout << bestProfit(earn, L, g, c) << '\n';
    return 0;
}
