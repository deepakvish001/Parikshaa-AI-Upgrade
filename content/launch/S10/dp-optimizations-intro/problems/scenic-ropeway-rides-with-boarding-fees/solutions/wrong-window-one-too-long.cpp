#include <bits/stdc++.h>
using namespace std;

// Stations are 0-indexed. h[i] is the height and f[i] the fee. Return the largest total score.
long long scenicScore(int n, int k, const vector<int>& h, const vector<int>& f) {
    vector<long long> best(n, 0);
    deque<pair<int, long long>> up, down;
    for (int j = 1; j < n; j++) {
        int i = j - 1;
        long long plus = best[i] + h[i], minus = best[i] - h[i];
        while (!up.empty() && up.back().second <= plus) up.pop_back();
        up.push_back({i, plus});
        while (!down.empty() && down.back().second <= minus) down.pop_back();
        down.push_back({i, minus});
        if (up.front().first < j - k - 1) up.pop_front();
        if (down.front().first < j - k - 1) down.pop_front();
        best[j] = max(up.front().second - h[j], down.front().second + h[j]) - f[j];  // viz: ride
    }
    return best[n - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> h(n), f(n);
    for (int& x : h) cin >> x;
    for (int& x : f) cin >> x;
    cout << scenicScore(n, k, h, f) << '\n';
    return 0;
}
