#include <bits/stdc++.h>
using namespace std;

// roads[i] = {a, b} is road i + 1; a call is {1, e, 0} or {2, u, v}. Return one answer for each question.
vector<bool> canDrive(int n, const vector<pair<int, int>>& roads, const vector<array<int, 3>>& calls) {
    int m = roads.size();
    vector<int> first(n + 2, 0), order(m);
    for (auto [a, b] : roads) first[a + 1]++;
    for (int a = 1; a <= n + 1; a++) first[a] += first[a - 1];
    vector<int> fill = first;
    for (int e = 0; e < m; e++) order[fill[roads[e].first]++] = e;
    vector<char> opened(m, 1);
    vector<unsigned long long> when(m), reach(n + 1);
    vector<bool> answers;
    size_t at = 0;
    while (at < calls.size()) {
        for (int e = 0; e < m; e++) when[e] = opened[e] ? ~0ULL : 0;
        for (auto& r : reach) r = 0;
        vector<int> goals;
        while (at < calls.size() && goals.size() < 64) {
            auto [kind, x, y] = calls[at++];
            if (kind == 1) {
                opened[x - 1] ^= 1;
                when[x - 1] ^= ~0ULL << goals.size();
            } else {
                reach[x] |= 1ULL << goals.size();
                goals.push_back(y);
            }
        }
        for (int a = 1; a <= n; a++) {
            if (!reach[a]) continue;
            for (int i = first[a]; i < first[a + 1]; i++) {
                int e = order[i];
                reach[roads[e].second] |= reach[a] & when[e];  // viz: pass
            }
        }
        for (size_t i = 0; i < goals.size(); i++) answers.push_back(reach[goals[i]] >> i & 1);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> roads(m);
    for (auto& [a, b] : roads) cin >> a >> b;
    vector<array<int, 3>> calls(q);
    for (auto& call : calls) {
        cin >> call[0] >> call[1];
        call[2] = 0;
        if (call[0] == 2) cin >> call[2];
    }
    for (bool yes : canDrive(n, roads, calls)) cout << (yes ? "YES\n" : "NO\n");
    return 0;
}
