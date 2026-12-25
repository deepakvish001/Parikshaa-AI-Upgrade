#include <bits/stdc++.h>
using namespace std;

vector<int> bestGlows(int n, const vector<array<int, 3>>& pipes, const vector<array<int, 3>>& tours) {
    int total = 2 * n + 2;
    vector<vector<pair<int, int>>> near(total);
    for (const auto& e : pipes) {
        int u = e[0], v = e[1], w = e[2];
        near[2 * u].push_back({2 * v + 1, w});
        near[2 * v + 1].push_back({2 * u, w});
        near[2 * u + 1].push_back({2 * v, w});
        near[2 * v].push_back({2 * u + 1, w});
    }
    vector<int> part(total, -1), value(total, 0), stack;
    vector<array<int, 30>> bases;
    for (int start = 2; start < total; start++) {
        if (part[start] >= 0) continue;
        int number = bases.size();
        array<int, 30> basis{};
        part[start] = number;
        stack.push_back(start);
        while (!stack.empty()) {
            int x = stack.back();
            stack.pop_back();
            for (auto [y, w] : near[x]) {
                if (part[y] < 0) {
                    part[y] = number;
                    value[y] = value[x] ^ w;
                    stack.push_back(y);
                } else {
                    int loop = value[x] ^ value[y] ^ w;
                    for (int bit = 29; bit >= 0 && loop; bit--) {
                        if (!((loop >> bit) & 1)) continue;
                        if (!basis[bit]) {
                            basis[bit] = loop;
                            break;
                        }
                        loop ^= basis[bit];
                    }
                }
            }
        }
        bases.push_back(basis);
    }
    vector<int> result;
    for (const auto& t : tours) {
        int s = 2 * t[0], e = 2 * t[1] + t[2], best = -1;
        vector<char> seen(total, 0);
        vector<int> todo{s};
        seen[s] = 1;
        while (!todo.empty()) {
            int x = todo.back();
            todo.pop_back();
            for (auto [y, w] : near[x]) {
                if (!seen[y]) {
                    seen[y] = 1;
                    value[y] = value[x] ^ w;
                    todo.push_back(y);
                }
            }
        }
        if (part[s] == part[e]) {
            best = value[s] ^ value[e];
            for (int bit = 29; bit >= 0; bit--) best = max(best, best ^ bases[part[s]][bit]);
        }
        result.push_back(best);  // viz: tour
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> pipes(m), tours(q);
    for (auto& e : pipes) cin >> e[0] >> e[1] >> e[2];
    for (auto& t : tours) cin >> t[0] >> t[1] >> t[2];
    for (int v : bestGlows(n, pipes, tours)) cout << v << '\n';
    return 0;
}
