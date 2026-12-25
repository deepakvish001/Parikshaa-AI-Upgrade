#include <bits/stdc++.h>
using namespace std;

struct Group {
    int a;
    long long d, w;
};

// seats[1..m]. Return the largest number of people.
long long mostPassengers(int m, const vector<long long>& seats, const vector<Group>& groups) {
    vector<vector<pair<long long, long long>>> here(m + 1);
    for (const Group& g : groups) here[g.a].push_back({g.d, g.w});
    vector<long long> best{0};
    for (int j = m; j >= 1; j--) {
        int size = m - j + 1;
        vector<long long> nxt(size + 1, LLONG_MAX), step(size + 3, 0);
        for (int k = 0; k < size; k++) {
            nxt[k] = min(nxt[k], best[k] + seats[j]);
            nxt[k + 1] = best[k];
        }
        for (auto [d, w] : here[j]) {
            step[1] += w;
            long long full = d / w;
            if (full < size) {
                step[full + 1] += d - full * w - w;
                step[full + 2] -= d - full * w;
            }
        }
        long long grow = 0, total = 0;
        for (int k = 1; k <= size; k++) {
            grow += step[k];
            total += grow;
            nxt[k] += total;
        }
        best = nxt;  // viz: train
    }
    return *min_element(best.begin(), best.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> seats(m + 1, 0);
    for (int j = 1; j <= m; j++) cin >> seats[j];
    vector<Group> groups(n);
    for (Group& g : groups) cin >> g.a >> g.d >> g.w;
    cout << mostPassengers(m, seats, groups) << '\n';
    return 0;
}
