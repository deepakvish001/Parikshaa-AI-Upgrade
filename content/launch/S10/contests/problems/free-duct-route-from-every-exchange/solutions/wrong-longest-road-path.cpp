#include <bits/stdc++.h>
using namespace std;

vector<long long> exchangeCosts(int n, int k, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& [u, v, w] : roads) {
        near[u].push_back({v, w});
        near[v].push_back({u, w});
    }
    vector<int> parent(n + 1), length(n + 1), order{1}, size(n + 1, 1);
    for (size_t i = 0; i < order.size(); i++) {
        int v = order[i];
        for (auto [u, w] : near[v])
            if (u != parent[v]) {
                parent[u] = v;
                length[u] = w;
                order.push_back(u);
            }
    }
    for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];

    vector<long long> downPrice(n + 1), upPrice(n + 1), total(n + 1), first(n + 1), second(n + 1), above(n + 1);
    for (int i = 1; i < n; i++) {
        int v = order[i];
        downPrice[v] = (long long)length[v] * ((size[v] + k - 1) / k);
        upPrice[v] = (long long)length[v] * ((n - size[v] + k - 1) / k);
        total[1] += downPrice[v];
    }
    for (int i = n - 1; i > 0; i--) {
        int v = order[i], p = parent[v];
        long long value = downPrice[v] + first[v];  // viz: branch
        if (value > first[p]) {
            second[p] = first[p];
            first[p] = value;
        } else if (value > second[p]) {
            second[p] = value;
        }
    }
    for (int i = 1; i < n; i++) {
        int v = order[i], p = parent[v];
        long long other = downPrice[v] + first[v] == first[p] ? second[p] : first[p];
        above[v] = upPrice[v] + max(above[p], other);
        total[v] = total[p] - downPrice[v] + upPrice[v];
    }
    {
        vector<long long> paid(n + 1);
        for (int i = 1; i < n; i++) {
            int v = order[i], p = parent[v];
            total[v] = total[p] - downPrice[v] + upPrice[v];
        }
        auto sweep = [&](int start, vector<long long>& dist) {
            vector<int> todo{start}, from(n + 1, 0);
            dist.assign(n + 1, 0);
            for (size_t i = 0; i < todo.size(); i++) {
                int v = todo[i];
                for (auto [u, w] : near[v])
                    if (u != from[v]) {
                        from[u] = v;
                        dist[u] = dist[v] + w;
                        todo.push_back(u);
                    }
            }
            return (int)(max_element(dist.begin(), dist.end()) - dist.begin());
        };
        vector<long long> fromA, fromB, tmp;
        int a = sweep(1, tmp);
        if (a == 0) a = 1;
        int b = sweep(a, fromA);
        if (b == 0) b = a;
        sweep(b, fromB);
        for (int target : {a, b}) {
            vector<int> todo{target}, from(n + 1, 0);
            vector<long long> cost(n + 1, 0);
            for (size_t i = 0; i < todo.size(); i++) {
                int v = todo[i];
                for (auto [u, w] : near[v])
                    if (u != from[v]) {
                        from[u] = v;
                        cost[u] = cost[v] + (parent[u] == v ? upPrice[u] : downPrice[v]);
                        todo.push_back(u);
                    }
            }
            auto& dist = target == a ? fromA : fromB;
            auto& other = target == a ? fromB : fromA;
            for (int v = 1; v <= n; v++)
                if (dist[v] >= other[v]) paid[v] = cost[v];
        }
        vector<long long> answer;
        for (int v = 1; v <= n; v++) answer.push_back(total[v] - paid[v]);
        return answer;
    }
    vector<long long> answer;
    for (int v = 1; v <= n; v++) answer.push_back(total[v] - max(first[v], above[v]));
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<array<int, 3>> roads(n - 1);
    for (auto& [u, v, w] : roads) cin >> u >> v >> w;
    vector<long long> answer = exchangeCosts(n, k, roads);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
