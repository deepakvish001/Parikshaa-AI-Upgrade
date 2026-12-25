#include <bits/stdc++.h>
using namespace std;

struct Ruins {
    int n;
    vector<int> number, parent, depth, top;
    struct Seen {
        int all, branch, dist;  // ids of two count lists (branch is -1 at the centre) and the distance
    };
    vector<vector<int>> counts;
    vector<vector<Seen>> chain;  // for each node, one entry for each centre whose piece holds it

    Ruins(int size_, const vector<pair<int, int>>& tunnels) : n(size_), number(n + 1, 0), parent(n, -1), depth(n, 0), top(n, 0), chain(2 * n) {
        vector<vector<int>> beside(n + 1), near(2 * n);
        for (auto [u, v] : tunnels) beside[u].push_back(v), beside[v].push_back(u);
        vector<int> order = {1}, up(n + 1, 0), size(n + 1, 1);
        for (size_t h = 0; h < order.size(); h++) {
            for (int v : beside[order[h]]) {
                if (v != up[order[h]]) up[v] = order[h], order.push_back(v);
            }
        }
        for (int h = n - 1; h >= 0; h--) size[up[order[h]]] += size[order[h]];
        // new numbers in a walk that takes the largest child first: a heavy path has numbers in a row
        for (int u : order) {
            int a = number[u], now = a + 1, heavy = 0;
            for (int v : beside[u]) {
                if (v != up[u] && (heavy == 0 || size[v] > size[heavy])) heavy = v;
            }
            auto give = [&](int v) {
                number[v] = now;
                parent[now] = a;
                depth[now] = depth[a] + 1;
                top[now] = now == a + 1 ? top[a] : now;
                now += size[v];
            };
            if (heavy) give(heavy);
            for (int v : beside[u]) {
                if (v != up[u] && v != heavy) give(v);
            }
        }
        // the middle of the tunnel above ruin v is node n + v; distances count half tunnels
        for (int v = 1; v < n; v++) {
            near[v].push_back(n + v), near[n + v].push_back(v);
            near[parent[v]].push_back(n + v), near[n + v].push_back(parent[v]);
        }
        vector<char> gone(2 * n, 0);
        vector<int> todo = {0}, weight(2 * n, 0);
        vector<array<int, 3>> line;  // node, where it came from, distance
        auto spread = [&](int start, int back, int dist) {
            line.assign(1, {start, back, dist});
            for (size_t h = 0; h < line.size(); h++) {
                auto [u, from, d] = line[h];
                for (int v : near[u]) {
                    if (v != from && !gone[v]) line.push_back({v, u, d + 1});
                }
            }
        };
        while (!todo.empty()) {
            spread(todo.back(), -1, 0);
            todo.pop_back();
            int centre = line[0][0];
            for (auto& x : line) weight[x[0]] = 1;
            for (int h = (int)line.size() - 1; h >= 0; h--) {
                if (2 * weight[line[h][0]] >= (int)line.size()) {
                    centre = line[h][0];
                    break;
                }
                weight[line[h][1]] += weight[line[h][0]];
            }
            int all = counts.size();
            counts.push_back({centre < n ? 1 : 0});
            chain[centre].push_back({all, -1, 0});
            gone[centre] = 1;
            for (int start : near[centre]) {
                if (gone[start]) continue;
                todo.push_back(start);
                spread(start, centre, 1);
                vector<int> branch(line.back()[2] + 1, 0);
                for (auto [u, from, d] : line) {
                    if (u < n) branch[d]++;
                    chain[u].push_back({all, (int)counts.size(), d});
                }
                if (counts[all].size() < branch.size()) counts[all].resize(branch.size(), 0);
                for (size_t d = 0; d < branch.size(); d++) counts[all][d] += branch[d];
                partial_sum(branch.begin(), branch.end(), branch.begin());
                counts.push_back(branch);
            }
            partial_sum(counts[all].begin(), counts[all].end(), counts[all].begin());
        }
    }

    // how many ruins are at most far half tunnels from node u
    long long within(int u, int far) const {
        long long found = 0;
        for (const Seen& s : chain[u]) {
            int rest = far - s.dist;
            if (rest < 0) continue;
            found += counts[s.all][min(rest, (int)counts[s.all].size() - 1)];
            if (s.branch >= 0) found -= counts[s.branch][min(rest, (int)counts[s.branch].size() - 1)];
        }
        return found;
    }

    int meet(int u, int v) const {
        while (top[u] != top[v]) {
            if (top[u] < top[v]) swap(u, v);
            u = parent[top[u]];
        }
        return min(u, v);
    }

    // the node `half` half tunnels above ruin v
    int climb(int v, int half) const {
        int steps = half / 2;
        while (v - top[v] < steps) {
            steps -= v - top[v] + 1;
            v = parent[top[v]];
        }
        return v - steps + (half % 2 ? n : 0);
    }

    // a neighbourhood: centre and reach in half tunnels; reach -1: nothing
    using Part = pair<int, int>;

    Part common(Part one, Part two) const {
        auto [a, ra] = one;
        auto [b, rb] = two;
        if (ra < 0 || rb < 0) return {0, -1};
        int half_a = a >= n, half_b = b >= n, u = a - half_a * n, v = b - half_b * n;
        int deep_a = 2 * depth[u] - half_a, deep_b = 2 * depth[v] - half_b;
        int high = min({2 * depth[meet(u, v)], deep_a, deep_b});
        int gap = deep_a + deep_b - 2 * high;
        if (gap > ra + rb) return {0, -1};
        if (ra >= gap + rb) return two;
        if (rb >= gap + ra) return one;
        int steps = (gap + ra - rb) / 2;  // from a towards b
        int centre = steps <= deep_a - high ? climb(u, steps + half_a) : climb(v, gap - steps + half_b);
        return {centre, (ra + rb - gap) / 2};
    }
};

// tunnels: pairs of ruins 1..n; nights: lists of pairs {ruin, reach}. Return the answers.
vector<long long> safeRuins(int n, const vector<pair<int, int>>& tunnels, const vector<vector<pair<int, int>>>& nights) {
    Ruins ruins(n, tunnels);
    vector<long long> answers;
    for (auto& camps : nights) {
        int k = camps.size();
        vector<pair<int, int>> parts(k), after(k + 1, {0, 4 * n});  // after[i]: common part of the camps i, i + 1, ...
        for (int i = 0; i < k; i++) parts[i] = {ruins.number[camps[i].first], 2 * camps[i].second};
        for (int i = k - 1; i > 0; i--) after[i] = ruins.common(parts[i], after[i + 1]);
        pair<int, int> before = {0, 4 * n};
        long long found = 0;
        for (int i = 0; i < k; i++) {
            auto [centre, reach] = ruins.common(before, after[i + 1]);
            found += ruins.within(centre, reach);  // viz: camp
            before = ruins.common(before, parts[i]);
        }
        answers.push_back(found - (k - 1) * ruins.within(before.first, before.second));
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, int>> tunnels(n - 1);
    for (auto& [u, v] : tunnels) cin >> u >> v;
    vector<vector<pair<int, int>>> nights(q);
    for (auto& camps : nights) {
        int k;
        cin >> k;
        camps.resize(k);
        for (auto& [c, r] : camps) cin >> c >> r;
    }
    for (long long x : safeRuins(n, tunnels, nights)) cout << x << '\n';
    return 0;
}
