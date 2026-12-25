#include <bits/stdc++.h>
using namespace std;

long long bestBanner(const vector<int>& h) {
    int n = h.size();
    vector<int> before(n), after(n), order(n);
    for (int i = 0; i < n; i++) before[i] = i - 1, after[i] = i + 1, order[i] = i;
    sort(order.begin(), order.end(), [&](int x, int y) { return h[x] != h[y] ? h[x] > h[y] : x > y; });
    long long best = 0;
    for (int j : order) {
        int a = before[j], c = after[j];
        int aa = a >= 0 ? before[a] : -1;
        int cc = c < n ? after[c] : n;
        int first = c - aa - 1, second = cc - a - 1;
        if (first >= 2) best = std::max(best, (long long)first * h[j]);
        if (second >= 2) best = std::max(best, (long long)second * h[j]);
        if (a >= 0) after[a] = c;  // viz: drop
        if (c < n) before[c] = a;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << bestBanner(h) << '\n';
    return 0;
}
