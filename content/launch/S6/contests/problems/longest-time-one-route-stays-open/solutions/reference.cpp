#include <bits/stdc++.h>
using namespace std;

static int findRoot(vector<int>& group, int x) {
    while (group[x] != x) x = group[x] = group[group[x]];
    return x;
}

// corridor i joins u[i] and v[i] and is open from l[i] to r[i]. Return the number of minutes.
int longestStay(int n, const vector<int>& u, const vector<int>& v, const vector<int>& l, const vector<int>& r) {
    int m = u.size();
    vector<int> order(m);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return r[a] > r[b]; });
    set<int> starts(l.begin(), l.end());
    int best = 0;
    for (int start : starts) {
        vector<int> group(n + 1);
        iota(group.begin(), group.end(), 0);
        for (int i : order) {
            if (r[i] - start + 1 <= best) break;
            if (l[i] > start) continue;
            int a = findRoot(group, u[i]), b = findRoot(group, v[i]);
            group[a] = b;  // viz: join
            if (findRoot(group, 1) == findRoot(group, n)) {
                best = r[i] - start + 1;  // viz: better
                break;
            }
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m), l(m), r(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> l[i] >> r[i];
    cout << longestStay(n, u, v, l, r) << '\n';
    return 0;
}
