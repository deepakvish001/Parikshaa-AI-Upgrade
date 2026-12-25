#include <bits/stdc++.h>
using namespace std;

// h[1..n]; par[i] is the older neighbour of village i >= 2. Return {roads, routes}.
pair<int, long long> seesawDrive(int n, const vector<int>& h, const vector<int>& par) {
    vector<int> length[2];
    vector<long long> count_[2];
    for (int s = 0; s < 2; s++) {
        length[s].assign(n + 1, 0);
        count_[s].assign(n + 1, 1);
    }
    int best = 0;
    long long ways = 0;
    for (int c = n; c >= 2; c--) {
        int p = par[c];
        if (h[c] == h[p]) continue;
        int side = h[c] > h[p] ? 1 : 0;
        int arm = 1 + length[1 - side][c];  // viz: arm
        long long num = count_[1 - side][c];
        int have = length[side][p];
        long long old = count_[side][p];
        for (int s = 0; s < 2; s++) {
            int total = length[s][p] + arm;
            long long made = count_[s][p] * num;
            if (length[s][p] == 0 && s != side) continue;
            if (total > best) {
                best = total;
                ways = made;
            } else if (total == best) {
                ways += made;
            }
        }
        if (arm > have) {
            length[side][p] = arm, count_[side][p] = num;  // viz: keep
        } else if (arm == have) {
            count_[side][p] = old + num;
        }
    }
    if (best == 0) return {0, n};
    return {best, ways};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n + 1, 0), par(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> h[i];
    for (int i = 2; i <= n; i++) cin >> par[i];
    auto [roads, routes] = seesawDrive(n, h, par);
    cout << roads << ' ' << routes << '\n';
    return 0;
}
