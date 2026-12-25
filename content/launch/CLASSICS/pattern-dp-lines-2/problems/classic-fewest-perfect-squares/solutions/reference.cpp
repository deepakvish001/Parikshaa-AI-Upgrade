#include <bits/stdc++.h>
using namespace std;

int minSlabs(int n) {
    vector<int> best(n + 1, 0);
    for (int m = 1; m <= n; m++) {
        int low = 5;
        for (int s = 1; s * s <= m; s++) low = std::min(low, best[m - s * s]);
        best[m] = low + 1;  // viz: fill
    }
    return best[n];
}

int main() {
    int n;
    cin >> n;
    cout << minSlabs(n) << '\n';
    return 0;
}
