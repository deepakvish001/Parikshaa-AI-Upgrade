#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> c(m);
    for (int i = 0; i < m; i++) cin >> c[i];
    // If "largest token first" ever fails, it already fails below c[m-2] + c[m-1].
    int limit = (m >= 2) ? c[m - 2] + c[m - 1] : 1;
    vector<int> best(limit, 0), greedy(limit, 0);
    int top = 0;  // index of the largest token value <= x
    for (int x = 1; x < limit; x++) {
        while (top + 1 < m && c[top + 1] <= x) top++;
        greedy[x] = 1 + greedy[x - c[top]];
        int fewest = INT_MAX;
        for (int i = 0; i <= top; i++) fewest = std::min(fewest, best[x - c[i]]);
        best[x] = 1 + fewest;
        if (greedy[x] > best[x]) {  // viz: compare
            cout << x << "\n";  // viz: found
            return 0;
        }
    }
    cout << -1 << "\n";
    return 0;
}
