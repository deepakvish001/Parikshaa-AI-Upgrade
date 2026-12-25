#include <bits/stdc++.h>
using namespace std;

int bestEarning(int n, int L, const vector<int>& need, const vector<int>& pay) {
    vector<int> best(L + 1, 0);
    for (int i = 0; i < n; i++) {
        for (int x = need[i]; x <= L; x++) {
            if (best[x - need[i]] + pay[i] > best[x]) best[x] = best[x - need[i]] + pay[i];
        }
        int top = best[L];  // viz: design
        (void)top;
    }
    return best[L];
}

int main() {
    int n, L;
    cin >> n >> L;
    vector<int> need(n), pay(n);
    for (int i = 0; i < n; i++) cin >> need[i] >> pay[i];
    cout << bestEarning(n, L, need, pay) << '\n';
    return 0;
}
