#include <bits/stdc++.h>
using namespace std;

// Return the largest total of health points.
long long mostSaved(int T, const vector<int>& t, const vector<int>& v, const vector<int>& d) {
    int n = t.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return (long long)t[a] * d[b] < (long long)t[b] * d[a]; });
    const long long low = -1000000000000000000LL;
    vector<long long> plain(T + 1, low), shot(T + 1, low);
    plain[0] = 0;
    for (int i : order) {
        for (int x = T; x >= 0; x--) {
            shot[x] = std::max(shot[x], plain[x] + v[i]);  // viz: shot
            if (x >= t[i]) {
                long long gain = v[i] - (long long)d[i] * x;
                shot[x] = std::max(shot[x], shot[x - t[i]] + gain);
                plain[x] = std::max(plain[x], plain[x - t[i]] + gain);
            }
        }
    }
    return std::max(*max_element(plain.begin(), plain.end()), *max_element(shot.begin(), shot.end()));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T;
    cin >> n >> T;
    vector<int> t(n), v(n), d(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> v[i] >> d[i];
    cout << mostSaved(T, t, v, d) << '\n';
    return 0;
}
