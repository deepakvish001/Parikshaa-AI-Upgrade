#include <bits/stdc++.h>
using namespace std;

struct Forest {
    int a, size = 0;
    vector<vector<int>> adj;
    vector<int> roleOf, owner, par, st;
    vector<char> reached, seen;
    Forest(int a_, int b) : a(a_), adj(a_), roleOf(a_, -1), owner(b, -1), par(b, 0), reached(a_, 1), seen(b, 0) {}
    void augment(int y) {
        while (y >= 0) {
            int x = par[y], following = roleOf[x];
            roleOf[x] = y;
            owner[y] = x;
            y = following;
        }
    }
    bool step(int x, int y) {
        seen[y] = 1;
        par[y] = x;
        if (owner[y] < 0) {
            augment(y);
            return true;
        }
        reached[owner[y]] = 1;
        st.push_back(owner[y]);
        return false;
    }
    bool grow() {
        while (!st.empty()) {
            int x = st.back();
            st.pop_back();
            for (int y : adj[x])
                if (!seen[y] && step(x, y)) return true;
        }
        return false;
    }
    void add(int x, int y) {
        adj[x].push_back(y);  // viz: add
        if (!reached[x] || seen[y]) return;
        st.clear();
        if (!step(x, y) && !grow()) return;
        size++;
        fill(seen.begin(), seen.end(), 0);
        st.clear();
        for (int u = 0; u < a; u++) {
            reached[u] = roleOf[u] < 0;
            if (reached[u]) st.push_back(u);
        }
        grow();
    }
};
// pairs[i] = {actor, role} from 1; drops = offer numbers from 1. Return q + 1 answers.
vector<int> rolesAfterDrops(int a, int b, const vector<pair<int, int>>& pairs, const vector<int>& drops) {
    Forest f(a, b);
    vector<char> gone(pairs.size(), 0);
    for (int d : drops) gone[d - 1] = 1;
    for (size_t i = 0; i < pairs.size(); i++)
        if (!gone[i]) f.add(pairs[i].first - 1, pairs[i].second - 1);
    vector<int> answers = {f.size};
    for (int i = (int)drops.size() - 1; i >= 0; i--) {
        f.add(pairs[drops[i] - 1].first - 1, pairs[drops[i] - 1].second - 1);
        answers.push_back(f.size);  // viz: rec
    }
    reverse(answers.begin(), answers.end());
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, k, q;
    cin >> a >> b >> k >> q;
    vector<pair<int, int>> pairs(k);
    for (auto& p : pairs) cin >> p.first >> p.second;
    vector<int> drops(q);
    for (int& d : drops) cin >> d;
    for (int v : rolesAfterDrops(a, b, pairs, drops)) cout << v << ' ';
    cout << '\n';
    return 0;
}
