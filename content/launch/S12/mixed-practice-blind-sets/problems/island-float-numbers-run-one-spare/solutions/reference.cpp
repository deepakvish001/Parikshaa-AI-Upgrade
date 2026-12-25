#include <bits/stdc++.h>
using namespace std;

// a[i] and parent[i] are for island i, 1-indexed. Return the n answers.
vector<int> longestRuns(int n, const vector<int>& a, const vector<int>& parent) {
    vector<int> values(a.begin() + 1, a.end());
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int m = values.size();
    vector<int> size(n + 1, 1), heavy(n + 1, 0), enter(n + 1, 0), freeAt(n + 1, 0), order(n), id(n + 1);
    for (int v = 1; v <= n; v++) id[v] = lower_bound(values.begin(), values.end(), a[v]) - values.begin();
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        size[p] += size[v];
        if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
    }
    vector<vector<int>> children(n + 1);
    freeAt[1] = 1;
    order[0] = 1;
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        children[p].push_back(v);
        enter[v] = freeAt[p];
        freeAt[p] += size[v];
        freeAt[v] = enter[v] + 1;
        order[enter[v]] = v;
    }
    vector<char> present(m, 0);
    vector<int> other(m, 0), answer(n + 1, 0);
    int best = 0;
    auto add = [&](int i) {
        if (present[i]) return;
        present[i] = 1;
        int left = i, right = i;
        if (i && present[i - 1] && values[i - 1] == values[i] - 1) left = other[i - 1];
        if (i + 1 < m && present[i + 1] && values[i + 1] == values[i] + 1) right = other[i + 1];
        other[left] = right;
        other[right] = left;
        int found = values[right] - values[left] + 2;
        int up = right + 1, down = left - 1;
        if (up < m && values[up] == values[right] + 1) up++;
        if (down >= 0 && values[down] == values[left] - 1) down--;
        if (up < m && present[up] && values[up] == values[right] + 2)
            found = values[other[up]] - values[left] + 1;
        if (down >= 0 && present[down] && values[down] == values[left] - 2)
            found = std::max(found, values[right] - values[other[down]] + 1);
        if (found > best) best = found;  // viz: grow
    };
    vector<pair<int, int>> stack = {{1, 1}};
    while (!stack.empty()) {
        auto [code, keep] = stack.back();
        stack.pop_back();
        if (code > 0) {
            int v = code, big = heavy[v];
            stack.push_back({-v, keep});
            if (big) stack.push_back({big, 1});
            for (int child : children[v])
                if (child != big) stack.push_back({child, 0});
            continue;
        }
        int v = -code, start = enter[v], stop = start + size[v];
        int from = start, to = start;
        if (heavy[v]) { from = enter[heavy[v]]; to = from + size[heavy[v]]; }
        for (int at = start; at < from; at++) add(id[order[at]]);
        for (int at = to; at < stop; at++) add(id[order[at]]);
        answer[v] = best;  // viz: island
        if (!keep) {
            for (int at = start; at < stop; at++) present[id[order[at]]] = 0;
            best = 0;
        }
    }
    return vector<int>(answer.begin() + 1, answer.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int x : longestRuns(n, a, parent)) cout << x << ' ';
    cout << '\n';
    return 0;
}
