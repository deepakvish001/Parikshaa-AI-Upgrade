#include <bits/stdc++.h>
using namespace std;

long long leastLoss(int S, const vector<int>& c, const vector<int>& u, const vector<int>& s, const vector<int>& v) {
    const long long none = LLONG_MAX / 2;
    vector<long long> best(S + 1, none);
    best[0] = 0;
    long long answer = -1;
    for (size_t i = 0; i < c.size(); i++) {
        for (int freed = S; freed >= 0; freed--) {
            long long now = best[freed];
            if (now == none) continue;
            int to = min(S, freed + c[i]);
            best[to] = min(best[to], now + u[i]);
            to = min(S, freed + s[i]);
            best[to] = min(best[to], now + v[i]);
        }
        answer = best[S] < none ? best[S] : -1;  // viz: app
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, S;
    cin >> n >> S;
    vector<int> c(n), u(n), s(n), v(n);
    for (int i = 0; i < n; i++) cin >> c[i] >> u[i] >> s[i] >> v[i];
    cout << leastLoss(S, c, u, s, v) << '\n';
    return 0;
}
