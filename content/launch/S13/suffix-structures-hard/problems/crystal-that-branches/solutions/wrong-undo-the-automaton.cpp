#include <bits/stdc++.h>
using namespace std;

// The suffix automaton of all lines, built from the shortest lines to the longest.
struct Lines {
    int states = 1;
    vector<array<int, 26>> nxt;  // 0 means "no transition"
    vector<int> link, len;
    Lines(int n) : nxt(2 * n + 2), link(2 * n + 2, 0), len(2 * n + 2, 0) { link[0] = -1; }

    int copyOf(int p, int q, int x) {
        int clone = states++;
        nxt[clone] = nxt[q];
        link[clone] = link[q];
        len[clone] = len[p] + 1;
        link[q] = clone;
        while (p != -1 && nxt[p][x] == q) {
            nxt[p][x] = clone;
            p = link[p];
        }
        return clone;
    }

    // The state whose longest string is the line of state last plus the letter x.
    int extend(int last, int x) {
        if (nxt[last][x]) {
            int q = nxt[last][x];
            return len[q] == len[last] + 1 ? q : copyOf(last, q, x);
        }
        int cur = states++, p = last;
        len[cur] = len[last] + 1;
        while (p != -1 && !nxt[p][x]) {
            nxt[p][x] = cur;
            p = link[p];
        }
        if (p != -1) {
            int q = nxt[p][x];
            link[cur] = len[q] == len[p] + 1 ? q : copyOf(p, q, x);
        }
        return cur;
    }
};

// parent[v] for v = 2..n, type[v] for v = 1..n. Return the counts of the atoms 1..n.
vector<long long> lineVarieties(int n, const vector<int>& parent, const string& type) {
    vector<vector<int>> kids(n + 1);
    for (int v = 2; v <= n; v++) kids[parent[v]].push_back(v);
    {
        Lines now(n);
        vector<long long> count_(n + 1, 0);
        vector<int> at(n + 1, 0), todo = {1};
        struct Step { int start, states, copied, oldLink; };
        vector<Step> steps;
        vector<array<int, 3>> changed;  // state, letter, old target
        while (!todo.empty()) {
            int v = todo.back();
            todo.pop_back();
            if (v < 0) {
                Step step = steps.back();
                steps.pop_back();
                while ((int)changed.size() > step.start) {
                    auto [p, x, q] = changed.back();
                    changed.pop_back();
                    now.nxt[p][x] = q;
                }
                if (step.copied) now.link[step.copied] = step.oldLink;
                while (now.states > step.states) now.nxt[--now.states].fill(0);
                continue;
            }
            Step step = {(int)changed.size(), now.states, 0, 0};
            int x = type[v] - 'a', last = at[parent[v]], cur = now.states++, p = last;
            now.len[cur] = now.len[last] + 1;
            now.link[cur] = 0;
            for (; p != -1 && !now.nxt[p][x]; p = now.link[p]) {
                changed.push_back({p, x, 0});
                now.nxt[p][x] = cur;
            }
            if (p != -1) {
                int q = now.nxt[p][x];
                if (now.len[q] == now.len[p] + 1) {
                    now.link[cur] = q;
                } else {
                    int clone = now.states++;
                    now.nxt[clone] = now.nxt[q];
                    now.len[clone] = now.len[p] + 1;
                    step.copied = q;
                    step.oldLink = now.link[clone] = now.link[q];
                    now.link[q] = now.link[cur] = clone;
                    for (; p != -1 && now.nxt[p][x] == q; p = now.link[p]) {
                        changed.push_back({p, x, q});
                        now.nxt[p][x] = clone;
                    }
                }
            }
            at[v] = cur;
            count_[v] = count_[parent[v]] + now.len[cur] - now.len[now.link[cur]];
            steps.push_back(step);
            todo.push_back(-v);
            for (int w : kids[v]) todo.push_back(w);
        }
        if (n > 0) return vector<long long>(count_.begin() + 1, count_.end());
    }
    Lines lines(n);
    vector<int> state(n + 1, 0), depth(n + 1, 0), order = {1};
    for (int i = 0; i < (int)order.size(); i++) {  // layer by layer
        int v = order[i];
        state[v] = lines.extend(state[parent[v]], type[v] - 'a');
        depth[v] = depth[parent[v]] + 1;
        for (int w : kids[v]) order.push_back(w);
    }
    const vector<int>&link = lines.link, &len = lines.len;
    int states = lines.states;
    vector<vector<int>> byLength(n + 1);
    for (int x = 1; x < states; x++) byLength[len[x]].push_back(x);
    vector<int> weight(states, 1), place(states, 0), freeAt(states, 1);
    for (int l = n; l > 0; l--)
        for (int x : byLength[l]) weight[link[x]] += weight[x];
    vector<vector<int>> table(1, vector<int>(states, 0));
    for (int l = 1; l <= n; l++) {
        for (int x : byLength[l]) {  // preorder of the link tree
            int p = link[x];
            place[x] = freeAt[p];
            freeAt[p] += weight[x];
            freeAt[x] = place[x] + 1;
            table[0][place[x]] = len[p];
        }
    }
    for (int width = 1; 2 * width <= states; width *= 2) {
        const vector<int>& old = table.back();
        vector<int> row(states - 2 * width + 1);
        for (size_t i = 0; i < row.size(); i++) row[i] = min(old[i], old[i + width]);
        table.push_back(row);
    }
    // The longest common ending of the lines at the places a < b.
    auto common = [&](int a, int b) {
        int k = 31 - __builtin_clz(b - a);
        return min(table[k][a + 1], table[k][b + 1 - (1 << k)]);
    };
    set<int> places;
    vector<long long> total(n + 1, 0);
    vector<int> stack = {1};
    while (!stack.empty()) {
        int v = stack.back();
        stack.pop_back();
        if (v < 0) {
            places.erase(place[state[-v]]);
            continue;
        }
        int x = place[state[v]], old = 0;
        auto it = places.lower_bound(x);
        if (it != places.end()) old = max(old, common(x, *it));
        if (it != places.begin()) old = max(old, common(*std::prev(it), x));
        total[v] = total[parent[v]] + depth[v] - old;  // viz: atom
        places.insert(x);
        stack.push_back(-v);
        for (int w : kids[v]) stack.push_back(w);
    }
    return vector<long long>(total.begin() + 1, total.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0);
    for (int v = 2; v <= n; v++) cin >> parent[v];
    string type;
    cin >> type;
    vector<long long> answer = lineVarieties(n, parent, " " + type);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
