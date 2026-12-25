#include <bits/stdc++.h>
using namespace std;

// price[size - 1] is the price of a piece of size metres.
int bestCloth(int n, int k, int f, const vector<int>& price) {
    vector<int> best(n + 1, 0);
    for (int x = 1; x <= n; x++) {
        int top = x <= k ? price[x - 1] : -1000000000;
        for (int len = 1; len <= k && len < x; len++) {
            int value = price[len - 1] - f + best[x - len];
            if (value > top) top = value;
        }
        best[x] = top;  // viz: length
    }
    return best[n];
}

int main() {
    int n, k, f;
    cin >> n >> k >> f;
    vector<int> price(k);
    for (int& p : price) cin >> p;
    cout << bestCloth(n, k, f, price) << '\n';
    return 0;
}
