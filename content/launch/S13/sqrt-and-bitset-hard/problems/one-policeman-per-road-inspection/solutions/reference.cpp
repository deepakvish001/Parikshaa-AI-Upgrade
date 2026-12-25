#include <bits/stdc++.h>
using namespace std;

struct Groups {
    vector<int> up, turn, count, log;
    vector<long long> here, there;
    Groups(int n, const vector<long long>& pay) : up(n + 1), turn(n + 1, 0), count(n + 1, 1), here(pay), there(n + 1, 0) {
        for (int i = 0; i <= n; i++) up[i] = i;
    }
    // adds a road and returns the new total cost, or -1
    long long join(int a, int b, long long total) {
        int t = 1;
        while (up[a] != a) {
            t ^= turn[a];
            a = up[a];
        }
        while (up[b] != b) {
            t ^= turn[b];
            b = up[b];
        }
        if (a == b) return t ? -1 : total;
        if (count[a] < count[b]) swap(a, b);
        total -= min(here[a], there[a]) + min(here[b], there[b]);
        up[b] = a;
        turn[b] = t;
        count[a] += count[b];
        here[a] += t ? there[b] : here[b];
        there[a] += t ? here[b] : there[b];
        log.push_back(b);
        return total + min(here[a], there[a]);
    }
    void takeBack() {
        while (!log.empty()) {
            int b = log.back(), a = up[b];
            log.pop_back();
            count[a] -= count[b];
            here[a] -= turn[b] ? there[b] : here[b];
            there[a] -= turn[b] ? here[b] : there[b];
            up[b] = b;
            turn[b] = 0;
        }
    }
};

// pay[c] belongs to crossing c, roads[i] is road i (index 0 of both is not used); a visit is (l, r).
vector<long long> guardCosts(int n, const vector<long long>& pay, const vector<pair<int, int>>& roads,
                             const vector<pair<int, int>>& visits) {
    int m = (int)roads.size() - 1, q = visits.size();
    int size = max(1, (int)(m / sqrt(1.4 * q)));
    vector<vector<array<int, 3>>> groups(m / size + 1);
    for (int x = 0; x < q; x++) groups[visits[x].first / size].push_back({visits[x].second, visits[x].first, x});
    vector<long long> answers(q, -1);
    for (int g = 0; g < (int)groups.size(); g++) {
        if (groups[g].empty()) continue;
        sort(groups[g].begin(), groups[g].end());
        int end = (g + 1) * size, done = end - 1;
        Groups all(n, pay);
        long long total = 0;
        for (auto [r, l, x] : groups[g]) {
            while (done < r && total >= 0) {
                done++;
                total = all.join(roads[done].first, roads[done].second, total);  // viz: right
            }
            if (total < 0) break;
            all.log.clear();
            long long cost = total;
            for (int i = l; i < end && i <= r && cost >= 0; i++) {
                cost = all.join(roads[i].first, roads[i].second, cost);  // viz: left
            }
            answers[x] = cost;
            all.takeBack();
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<long long> pay(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> pay[i];
    vector<pair<int, int>> roads(m + 1), visits(q);
    for (int i = 1; i <= m; i++) cin >> roads[i].first >> roads[i].second;
    for (auto& v : visits) cin >> v.first >> v.second;
    for (long long cost : guardCosts(n, pay, roads, visits)) cout << cost << '\n';
    return 0;
}
