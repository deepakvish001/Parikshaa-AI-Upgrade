#include <bits/stdc++.h>
using namespace std;

int biggestTeam(const vector<int>& lo, const vector<int>& hi) {
    int n = lo.size();
    vector<int> change(n + 2, 0);
    for (int i = 0; i < n; i++) {
        if (lo[i] <= n) {
            change[lo[i]]++;
            change[min(hi[i], n) + 1]--;
        }
    }
    int willing = 0, best = 0;
    for (int k = 1; k <= n; k++) {
        willing += change[k];  // viz: size
        if (willing >= k) best = k;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> lo(n), hi(n);
    for (int i = 0; i < n; i++) cin >> lo[i] >> hi[i];
    cout << biggestTeam(lo, hi) << '\n';
    return 0;
}
