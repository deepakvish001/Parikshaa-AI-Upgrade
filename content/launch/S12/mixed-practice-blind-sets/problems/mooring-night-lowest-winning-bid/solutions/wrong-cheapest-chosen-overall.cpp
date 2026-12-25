#include <bits/stdc++.h>
using namespace std;

// d[i] and v[i] belong to boat i, 0-indexed. Return the borders.
vector<int> lowestBids(int n, const vector<int>& d, const vector<int>& v) {
    vector<int> cap(n), freeNight(n + 1), count(n + 1, 0), low(n + 1, INT_MAX), order(n);
    vector<char> taken(n, 0);
    for (int i = 0; i < n; i++) cap[i] = std::min(d[i], n), order[i] = i;
    for (int t = 0; t <= n; t++) freeNight[t] = t;
    sort(order.begin(), order.end(), [&](int x, int y) { return v[x] > v[y]; });
    for (int i : order) {
        int night = cap[i];
        while (freeNight[night] != night) {
            freeNight[night] = freeNight[freeNight[night]];
            night = freeNight[night];
        }
        if (night) {
            freeNight[night] = night - 1;
            taken[i] = 1;  // viz: take
            count[cap[i]]++;
            low[cap[i]] = v[i];
        }
    }
    vector<int> cheapest(n + 1, 0), firstFull(n + 1, 0), reach(n + 1, 0), result(n);
    vector<char> full(n + 1, 0);
    int seen = 0, small = INT_MAX;
    for (int t = 1; t <= n; t++) {
        seen += count[t];
        small = std::min(small, low[t]);
        full[t] = seen == t;
        cheapest[t] = small;
    }
    int nearest = 0;
    for (int t = n; t > 0; t--) {
        if (full[t]) nearest = t;
        firstFull[t] = nearest;
    }
    for (int i = 0; i < n; i++)
        if (!taken[i]) reach[firstFull[cap[i]]] = std::max(reach[firstFull[cap[i]]], v[i]);
    for (int t = n - 1; t > 0; t--) reach[t] = std::max(reach[t], reach[t + 1]);
    for (int i = 0; i < n; i++) {
        if (taken[i])
            result[i] = reach[cap[i]];  // viz: kept
        else
            result[i] = cheapest[n] == INT_MAX ? 0 : cheapest[n];  // viz: left
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n), v(n);
    for (int& x : d) cin >> x;
    for (int& x : v) cin >> x;
    for (int x : lowestBids(n, d, v)) cout << x << ' ';
    cout << '\n';
    return 0;
}
