#include <bits/stdc++.h>
using namespace std;

// parent[i] and design[i] are for weaver i, 1..n. Return the n answers in order.
vector<int> longestRuns(int n, const vector<int>& parent, const vector<int>& design) {
    vector<int> size(n + 1, 1), heavy(n + 1, 0), place(n + 1, 0), freeAt(n + 1, 0), order(n);
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        size[p] += size[v];
        if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
    }
    freeAt[1] = 1;
    order[0] = 1;
    for (int v = 2; v <= n; v++) {
        place[v] = freeAt[parent[v]];
        freeAt[parent[v]] += size[v];
        freeAt[v] = place[v] + 1;
        order[place[v]] = v;
    }
    vector<int> length(n + 2, 0), answer(n);
    vector<char> present(n + 2, 0);
    for (int head = 1; head <= n; head++) {
        if (head > 1 && heavy[parent[head]] == head) continue;
        vector<int> chain;
        for (int v = head; v; v = heavy[v]) chain.push_back(v);
        int best = 0, from = 0, to = 0;
        auto add = [&](int u) {
            int x = design[u];
            if (present[x]) return;
            present[x] = 1;
            int left = length[x - 1], right = length[x + 1], joined = left + right + 1;
            length[x] = length[x - left] = length[x + right] = joined;  // viz: join
            best = std::max(best, joined);
        };
        for (int k = (int)chain.size() - 1; k >= 0; k--) {
            int v = chain[k], start = place[v], end = place[v] + size[v];
            if (to) {
                for (int i = start; i < from; i++) add(order[i]);
                for (int i = to; i < end; i++) add(order[i]);
            } else {
                for (int i = start; i < end; i++) add(order[i]);
            }
            from = start;
            to = end;
            answer[v - 1] = best;  // viz: keep
        }
        for (int i = from; i < to; i++) {
            present[design[order[i]]] = 0;
            length[design[order[i]]] = 0;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> design(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> design[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int x : longestRuns(n, parent, design)) cout << x << ' ';
    cout << '\n';
    return 0;
}
