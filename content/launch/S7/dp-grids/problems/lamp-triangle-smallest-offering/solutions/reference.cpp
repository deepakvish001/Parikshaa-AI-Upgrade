#include <bits/stdc++.h>
using namespace std;

int cheapestDescent(const vector<vector<int>>& price) {
    int n = price.size();
    vector<int> best = price[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        for (int j = 0; j <= i; j++) {
            best[j] = price[i][j] + std::min(best[j], best[j + 1]);  // viz: take
        }
    }
    return best[0];
}

int main() {
    int n;
    cin >> n;
    vector<vector<int>> price(n);
    for (int i = 0; i < n; i++) {
        price[i].resize(i + 1);
        for (int& x : price[i]) cin >> x;
    }
    cout << cheapestDescent(price) << '\n';
    return 0;
}
