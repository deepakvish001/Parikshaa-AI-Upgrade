#include <bits/stdc++.h>
using namespace std;

long long bestEarning(const vector<int>& weights, int d) {
    int top = 0;
    for (int w : weights) top = max(top, w);
    vector<long long> money(top + 1, 0), best(top + 1, 0);
    for (int v = 1; v <= top; v++)
        for (int w : weights)
            if (w == v) money[v] += w;
    for (int w = 1; w <= top; w++) {
        long long before = w > d ? best[w - d - 1] : 0;
        best[w] = max(best[w - 1], before + money[w]);  // viz: weight
    }
    return best[top];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> weights(n);
    for (int& x : weights) cin >> x;
    cout << bestEarning(weights, d) << '\n';
    return 0;
}
