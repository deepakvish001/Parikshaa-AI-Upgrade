#include <bits/stdc++.h>
using namespace std;

pair<int, int> hiddenRoster(int m, int n, const vector<int>& p, const vector<int>& t) {
    long long target = 0, squares = 0, sum = 0, sq = 0;
    for (int v : p) {
        target += v;
        squares += 1LL * v * v;
    }
    int total = 0, first = 0;
    for (int i = 0; i < n; i++) {
        sum += t[i];
        sq += 1LL * t[i] * t[i];
        if (i >= m) {
            sum -= t[i - m];
            sq -= 1LL * t[i - m] * t[i - m];
        }
        if (i >= m - 1 && (sum - target) % m == 0) {
            long long d = (sum - target) / m;
            if (sq == squares + 2 * d * target + m * d * d) {
                total++;
                if (first == 0) first = i - m + 2;
            }
        }
    }
    return {total, first};
}

int main() {
    int m, n;
    cin >> m >> n;
    vector<int> p(m), t(n);
    for (int& v : p) cin >> v;
    for (int& v : t) cin >> v;
    auto [total, first] = hiddenRoster(m, n, p, t);
    cout << total << ' ' << first << '\n';
}
