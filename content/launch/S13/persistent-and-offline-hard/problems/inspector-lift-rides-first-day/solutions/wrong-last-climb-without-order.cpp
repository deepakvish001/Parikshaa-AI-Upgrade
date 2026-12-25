#include <bits/stdc++.h>
using namespace std;

// tunnels[d - 1] = {u, v} of day d, trips holds {l, r, k}. Return the answers.
vector<int> firstDays(int n, const vector<pair<int, int>>& tunnels, const vector<array<int, 3>>& trips) {
    int m = tunnels.size(), never = m + 1;
    vector<int> up(n + 1), when(n + 1, never), many(n + 1, 1);
    for (int i = 0; i <= n; i++) up[i] = i;
    for (int day = 1; day <= m; day++) {
        int u = tunnels[day - 1].first, v = tunnels[day - 1].second;
        while (up[u] != u) u = up[u];
        while (up[v] != v) v = up[v];
        if (u == v) continue;
        if (many[u] > many[v]) swap(u, v);
        up[u] = v;
        many[v] += many[u];
        when[u] = day;
    }
    vector<int> joined(n, 0);
    for (int i = 1; i < n; i++) {
        int a = i, b = i + 1, day = 0;
        while (a != b) {
            if (when[a] == never) swap(a, b);
            if (when[a] == never) {
                day = never;
                break;
            }
            day = max(day, when[a]);
            a = up[a];
        }
        joined[i] = day;  // viz: pair
    }
    // version i of the tree counts the days joined[1..i]
    vector<int> lc(1, 0), rc(1, 0), cnt(1, 0), root(1, 0);
    for (int i = 1; i < n; i++) {
        int day = joined[i], old = root.back(), lo = 1, hi = never;
        root.push_back(cnt.size());
        while (lo < hi) {
            cnt.push_back(cnt[old] + 1);
            int mid = (lo + hi) / 2, fresh = cnt.size();
            if (day <= mid) {
                lc.push_back(fresh);
                rc.push_back(rc[old]);
                old = lc[old];
                hi = mid;
            } else {
                lc.push_back(lc[old]);
                rc.push_back(fresh);
                old = rc[old];
                lo = mid + 1;
            }
        }
        cnt.push_back(cnt[old] + 1);
        lc.push_back(0);
        rc.push_back(0);
    }
    vector<int> answer;
    for (auto& t : trips) {
        int need = t[1] - t[0] - t[2];
        if (need <= 0) {
            answer.push_back(0);
            continue;
        }
        int a = root[t[0] - 1], b = root[t[1] - 1], lo = 1, hi = never;
        while (lo < hi) {
            int mid = (lo + hi) / 2, here = cnt[lc[b]] - cnt[lc[a]];
            if (need <= here) {
                a = lc[a];
                b = lc[b];
                hi = mid;
            } else {
                need -= here;
                a = rc[a];
                b = rc[b];
                lo = mid + 1;
            }
        }
        answer.push_back(lo < never ? lo : -1);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> tunnels(m);
    for (auto& t : tunnels) cin >> t.first >> t.second;
    vector<array<int, 3>> trips(q);
    for (auto& t : trips) cin >> t[0] >> t[1] >> t[2];
    for (int a : firstDays(n, tunnels, trips)) cout << a << '\n';
    return 0;
}
