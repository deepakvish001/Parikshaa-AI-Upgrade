#include <bits/stdc++.h>
using namespace std;

// Return {smallest total cost, smallest L with that cost}.
pair<long long, int> bestLength(const vector<int>& a, long long c) {
    int top = *max_element(a.begin(), a.end());
    vector<long long> longer(top, 0);
    long long total = 0;
    for (int x : a) {
        longer[x - 1]++;
        total += x;
    }
    for (int v = top - 2; v >= 0; v--) longer[v] += longer[v + 1];
    long long best = LLONG_MAX;
    int length = 0;
    for (int L = 1; L <= top; L++) {
        long long pieces = 0;
        for (int v = 0; v < top; v += L) pieces += longer[v];
        long long cost = (int)((L + (int)c) * (int)pieces) - total;
        if (cost < best) {
            best = cost, length = L;  // viz: better
        }
    }
    return {best, length};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long c;
    cin >> n >> c;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [cost, length] = bestLength(a, c);
    cout << cost << ' ' << length << '\n';
    return 0;
}
