#include <bits/stdc++.h>
using namespace std;

// Tempting: "a counterexample must be smaller than the largest token", so it only checks the
// amounts 1..c[m-1]. For tokens 1 3 4 the first failure is 6 = 3 + 3, past the largest token 4.
int main() {
    int m;
    cin >> m;
    vector<int> c(m);
    for (int i = 0; i < m; i++) cin >> c[i];
    int limit = c[m - 1] + 1;
    vector<int> best(limit, 0), greedy(limit, 0);
    int top = 0;
    for (int x = 1; x < limit; x++) {
        while (top + 1 < m && c[top + 1] <= x) top++;
        greedy[x] = 1 + greedy[x - c[top]];
        int fewest = INT_MAX;
        for (int i = 0; i <= top; i++) fewest = std::min(fewest, best[x - c[i]]);
        best[x] = 1 + fewest;
        if (greedy[x] > best[x]) {
            cout << x << "\n";
            return 0;
        }
    }
    cout << -1 << "\n";
    return 0;
}
