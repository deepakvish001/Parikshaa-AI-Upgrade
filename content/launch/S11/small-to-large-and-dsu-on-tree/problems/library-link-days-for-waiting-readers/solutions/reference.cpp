#include <bits/stdc++.h>
using namespace std;

struct Entry {
    bool held = false;
    vector<int> waiting;
};

// holding j: (hb[j], ht[j]); reader i: (rb[i], rt[i]); link of day d: (a[d-1], b[d-1]).
vector<int> servedDays(int n, const vector<int>& hb, const vector<int>& ht, const vector<int>& rb,
                       const vector<int>& rt, const vector<int>& a, const vector<int>& b) {
    vector<int> parent(n + 1), days(rb.size(), -1);
    iota(parent.begin(), parent.end(), 0);
    vector<unordered_map<int, Entry>> state(n + 1);
    for (size_t j = 0; j < hb.size(); j++) state[hb[j]][ht[j]].held = true;
    for (size_t i = 0; i < rb.size(); i++) {
        Entry& e = state[rb[i]][rt[i]];
        if (e.held) days[i] = 0;
        else e.waiting.push_back((int)i);
    }
    auto root = [&](int v) {
        while (parent[v] != v) v = parent[v] = parent[parent[v]];
        return v;
    };
    for (int day = 1; day <= (int)a.size(); day++) {
        int x = root(a[day - 1]), y = root(b[day - 1]);  // viz: link
        if (x == y) continue;
        if (state[x].size() < state[y].size()) swap(x, y);
        parent[y] = x;
        for (auto& [title, small] : state[y]) {
            auto it = state[x].find(title);
            if (it == state[x].end()) {
                state[x].emplace(title, move(small));
                continue;
            }
            Entry& big = it->second;
            if (big.held || small.held) {
                for (int i : big.waiting) days[i] = day;  // viz: serve
                for (int i : small.waiting) days[i] = day;
                big.held = true;
                vector<int>().swap(big.waiting);
            } else {
                if (big.waiting.size() < small.waiting.size()) big.waiting.swap(small.waiting);
                big.waiting.insert(big.waiting.end(), small.waiting.begin(), small.waiting.end());
            }
        }
        unordered_map<int, Entry>().swap(state[y]);
    }
    return days;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, h, r, m;
    cin >> n >> h >> r >> m;
    vector<int> hb(h), ht(h), rb(r), rt(r), a(m), b(m);
    for (int i = 0; i < h; i++) cin >> hb[i] >> ht[i];
    for (int i = 0; i < r; i++) cin >> rb[i] >> rt[i];
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    for (int d : servedDays(n, hb, ht, rb, rt, a, b)) cout << d << ' ';
    cout << '\n';
    return 0;
}
