#include <bits/stdc++.h>
using namespace std;

// Vectors use places 1..n. Return the largest total of a route.
int bestRoute(const vector<int>& val, const vector<int>& lc, const vector<int>& rc) {
    int n = (int)val.size() - 1;
    vector<int> down(n + 1, 0);
    int best = val[1];
    for (int v = n; v >= 1; v--) {
        int a = std::max(down[lc[v]], 0);
        int b = std::max(down[rc[v]], 0);
        down[v] = val[v] + std::max(a, b);  // viz: house
        best = std::max(best, val[v] + a + b);
    }
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<int> val(n + 1), lc(n + 1), rc(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i] >> lc[i] >> rc[i];
    cout << bestRoute(val, lc, rc) << '\n';
    return 0;
}
