#include <bits/stdc++.h>
using namespace std;

// to[i] for i = 1..n; question j is (vs[j], ks[j]). Return all the answers.
vector<int> countPulses(int n, const vector<int>& to, const vector<int>& vs, const vector<long long>& ks) {
    vector<int> waiting(n + 1, 0), order;
    for (int i = 1; i <= n; i++) waiting[to[i]]++;
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order.push_back(i);
    for (size_t head = 0; head < order.size(); head++) {
        int w = to[order[head]];
        if (--waiting[w] == 0) order.push_back(w);
    }
    vector<int> loopLen(n + 1, 0), place(n + 1, 0), base(n + 1, 0), roots;
    int classes = 0;
    for (int s = 1; s <= n; s++) {
        if (!waiting[s] || loopLen[s]) continue;
        vector<int> ring{s};
        for (int x = to[s]; x != s; x = to[x]) ring.push_back(x);
        for (int i = 0; i < (int)ring.size(); i++) {
            int x = ring[i];
            loopLen[x] = ring.size();
            place[x] = i;
            base[x] = classes;
            roots.push_back(x);
        }
        classes += ring.size();
    }
    vector<int> depth(n + 1, 0), root(n + 1, 0), sub(n + 1, 1), tin(n + 1, 0);
    vector<vector<int>> children(n + 1), atDepth(n + 1), group(classes);
    for (int v : order) {
        sub[to[v]] += sub[v];
        children[to[v]].push_back(v);
    }
    for (int v : roots) root[v] = v;
    for (int i = (int)order.size() - 1; i >= 0; i--) {
        int v = order[i], w = to[v];
        depth[v] = depth[w] + 1;  // viz: depth
        root[v] = root[w];
    }
    vector<int> stack = roots;
    int timer = 0;
    while (!stack.empty()) {
        int v = stack.back();
        stack.pop_back();
        tin[v] = timer;
        atDepth[depth[v]].push_back(timer++);
        for (int c : children[v]) stack.push_back(c);
    }
    vector<vector<int>> byDepth(n + 1);
    for (int v = 1; v <= n; v++) byDepth[depth[v]].push_back(v);
    for (int d = 0; d <= n; d++)
        for (int v : byDepth[d]) {
            int r = root[v];
            int phase = ((place[r] - d) % loopLen[r] + loopLen[r]) % loopLen[r];
            group[base[r] + phase].push_back(d);
        }
    vector<int> answer;
    for (size_t j = 0; j < vs.size(); j++) {
        int v = vs[j];
        long long k = min<long long>(ks[j], n);
        if (loopLen[v]) {
            long long len = loopLen[v];
            const vector<int>& g = group[base[v] + (int)((place[v] - k % len + len) % len)];
            answer.push_back(upper_bound(g.begin(), g.end(), k) - g.begin());
        } else if (depth[v] + k < n) {
            const vector<int>& level = atDepth[depth[v] + k];
            auto low = lower_bound(level.begin(), level.end(), tin[v]);
            answer.push_back(lower_bound(level.begin(), level.end(), tin[v] + sub[v]) - low);
        } else {
            answer.push_back(0);
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> to(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> to[i];
    vector<int> vs(q);
    vector<long long> ks(q);
    for (int j = 0; j < q; j++) cin >> vs[j] >> ks[j];
    for (int x : countPulses(n, to, vs, ks)) cout << x << '\n';
    return 0;
}
