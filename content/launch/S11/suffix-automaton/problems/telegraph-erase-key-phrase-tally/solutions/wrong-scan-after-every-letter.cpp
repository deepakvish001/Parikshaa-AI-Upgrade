#include <bits/stdc++.h>
using namespace std;

vector<long long> slow(const string& keys) {
    string message;
    vector<long long> history = {0}, out;
    vector<int> z;
    for (char ch : keys) {
        if (ch == '<') {
            if (!message.empty()) { message.pop_back(); history.pop_back(); }
        } else {
            message.push_back(ch);
            int n = message.size(), seen = 0;
            z.assign(n, 0);
            const char* s = message.data();
            for (int i = 1, l = 0, r = 0; i < n; i++) {
                if (i < r) z[i] = std::min(r - i, z[i - l]);
                while (i + z[i] < n && s[n - 1 - z[i]] == s[n - 1 - i - z[i]]) z[i]++;
                if (i + z[i] > r) { l = i; r = i + z[i]; }
                seen = std::max(seen, z[i]);
            }
            history.push_back(history.back() + n - seen);
        }
        out.push_back(history.back());
    }
    return out;
}

vector<long long> countPhrases(const string& keys) {
    if (keys.size() > 0) return slow(keys);
    vector<array<int, 26>> kids(1);
    kids[0].fill(0);
    vector<int> stack = {0}, typed;
    for (char ch : keys) {
        if (ch == '<') {
            if (stack.size() > 1) stack.pop_back();
            typed.push_back(-1);
            continue;
        }
        int c = ch - 'a', top = stack.back();
        if (!kids[top][c]) {
            kids[top][c] = kids.size();
            kids.push_back({});
        }
        stack.push_back(kids[top][c]);
        typed.push_back(stack.back());
    }
    int cap = 2 * kids.size() + 2, total = 1;
    vector<array<int, 26>> nx(cap);
    for (auto& row : nx) row.fill(0);
    vector<int> link(cap, -1), len(cap, 0);
    auto extend = [&](int last, int c) {
        int p = last, cur = -1, q;
        if (nx[p][c]) {
            q = nx[p][c];
            if (len[q] == len[p] + 1) return q;
        } else {
            cur = total++;
            len[cur] = len[last] + 1;
            link[cur] = 0;
            while (p >= 0 && !nx[p][c]) { nx[p][c] = cur; p = link[p]; }
            if (p < 0) return cur;
            q = nx[p][c];
            if (len[q] == len[p] + 1) { link[cur] = q; return cur; }
        }
        int clone = total++;
        nx[clone] = nx[q];
        link[clone] = link[q];
        len[clone] = len[p] + 1;
        while (p >= 0 && nx[p][c] == q) { nx[p][c] = clone; p = link[p]; }
        link[q] = clone;
        if (cur < 0) return clone;
        link[cur] = clone;
        return cur;
    };
    vector<int> state(kids.size(), 0), bfs = {0};
    for (size_t head = 0; head < bfs.size(); head++) {
        int v = bfs[head];
        for (int c = 0; c < 26; c++)
            if (kids[v][c]) {
                state[kids[v][c]] = extend(state[v], c);
                bfs.push_back(kids[v][c]);
            }
    }
    vector<int> order(total);
    for (int v = 0; v < total; v++) order[v] = v;
    stable_sort(order.begin(), order.end(), [&](int a, int b) { return len[a] < len[b]; });
    vector<int> depth(total, 0), jump(total, 0), weight(total, 1), tin(total, 0), freeAt(total, 1), at(total, 0);
    for (int i = 1; i < total; i++) {
        int v = order[i], p = link[v], j = jump[p];
        depth[v] = depth[p] + 1;
        jump[v] = depth[p] - depth[j] == depth[j] - depth[jump[j]] ? jump[j] : p;
    }
    for (int i = total - 1; i > 0; i--) weight[link[order[i]]] += weight[order[i]];
    for (int i = 1; i < total; i++) {
        int v = order[i], p = link[v];
        tin[v] = freeAt[p];
        freeAt[p] += weight[v];
        freeAt[v] = tin[v] + 1;
        at[tin[v]] = v;
    }
    auto shared = [&](int a, int b) {
        if (depth[a] < depth[b]) swap(a, b);
        while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : link[a];
        while (a != b) {
            if (jump[a] != jump[b]) { a = jump[a]; b = jump[b]; }
            else { a = link[a]; b = link[b]; }
        }
        return len[a];
    };
    set<int> live;
    vector<pair<int, long long>> history;
    vector<long long> answers;
    long long count_ = 0;
    for (int node : typed) {
        if (node < 0) {
            if (!history.empty()) {
                live.erase(history.back().first);
                count_ = history.back().second;
                history.pop_back();
            }
        } else {
            int x = state[node], t = tin[x], best = 0;
            auto it = live.lower_bound(t);
            if (it != live.end()) best = shared(x, at[*it]);
            if (it != live.begin()) best = std::max(best, shared(at[*prev(it)], x));
            history.push_back({t, count_});
            count_ += len[x] - best;
            live.insert(t);
        }
        answers.push_back(count_);  // viz: key
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string keys;
    cin >> keys;
    for (long long x : countPhrases(keys)) cout << x << '\n';
    return 0;
}
