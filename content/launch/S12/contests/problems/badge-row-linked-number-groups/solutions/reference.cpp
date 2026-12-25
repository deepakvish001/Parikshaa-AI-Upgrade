#include <bits/stdc++.h>
using namespace std;

vector<long long> linkScores(const vector<int>& badge, const vector<pair<int, int>>& queries) {
    int n = badge.size(), q = queries.size();
    int block = max(1, int(n / sqrt(double(max(1, q)))) + 1);
    vector<int> order(q);
    for (int i = 0; i < q; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int x, int y) {
        int a = (queries[x].first - 1) / block, b = (queries[y].first - 1) / block;
        return a != b ? a < b : queries[x].second < queries[y].second;
    });
    vector<long long> answer(q);
    vector<int> present(n + 2), length(n + 2);
    long long score = 0;
    int lastBlock = -1, right = 0, edge = 0;
    struct Change { int v, x, oldX, y, oldY; };
    vector<Change> undo;
    auto add = [&](int v, bool keep) {
        if (present[v]) return;
        int a = length[v - 1], b = length[v + 1], t = a + b + 1;
        if (keep) undo.push_back({v, v - a, length[v - a], v + b, length[v + b]});
        present[v] = 1;
        score += (long long)t * t - (long long)a * a - (long long)b * b;  // viz: add
        length[v - a] = length[v + b] = t;
    };
    for (int i : order) {
        int l = queries[i].first - 1, r = queries[i].second;
        int current = l / block;
        if (current != lastBlock) {
            lastBlock = current;
            fill(present.begin(), present.end(), 0);
            fill(length.begin(), length.end(), 0);
            score = 0;
            edge = right = min(n, (current + 1) * block);
        }
        while (right < r) add(badge[right++], false);
        long long saved = score;
        for (int p = l; p < min(r, edge); p++) add(badge[p], true);
        answer[i] = score;
        while (!undo.empty()) {
            Change c = undo.back();
            undo.pop_back();
            present[c.v] = 0;
            length[c.y] = c.oldY;
            length[c.x] = c.oldX;
        }
        score = saved;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> badge(n);
    for (int& x : badge) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& x : queries) cin >> x.first >> x.second;
    for (long long x : linkScores(badge, queries)) cout << x << '\n';
    return 0;
}
