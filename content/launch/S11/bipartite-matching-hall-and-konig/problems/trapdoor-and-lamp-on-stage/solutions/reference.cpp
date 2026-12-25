#include <bits/stdc++.h>
using namespace std;

static vector<vector<int>> nearTo, after;
static vector<int> mate, owner_, layer_, ptr_;

static bool climb(int u) {
    for (int& i = ptr_[u]; i < (int)nearTo[u].size(); i++) {
        int v = nearTo[u][i], z = owner_[v];
        if (z < 0 || (layer_[z] == layer_[u] + 1 && climb(z))) {
            mate[u] = v;
            owner_[v] = u;
            return true;
        }
    }
    layer_[u] = -1;
    return false;
}

static vector<int> order_, low_, comp_, stk, members;
static vector<bitset<20000>> reach_;
static int clock_;
static long long total_;

static void walk(int u) {
    order_[u] = low_[u] = ++clock_;  // viz: visit
    stk.push_back(u);
    for (int v : after[u]) {
        if (!order_[v]) {
            walk(v);
            low_[u] = std::min(low_[u], low_[v]);
        } else if (comp_[v] < 0) {
            low_[u] = std::min(low_[u], order_[v]);
        }
    }
    if (low_[u] != order_[u]) return;
    int name = reach_.size();
    reach_.emplace_back();
    members.clear();
    while (true) {
        int x = stk.back();
        stk.pop_back();
        comp_[x] = name;
        members.push_back(x);
        reach_[name][x] = 1;
        if (x == u) break;
    }
    for (int x : members)
        for (int v : after[x])
            if (comp_[v] != name) reach_[name] |= reach_[comp_[v]];
    total_ += (long long)members.size() * reach_[name].count();  // viz: group
}
// floor: h strings of '.' and '#'. Return the number of pairs, or -1.
long long goodSpots(int h, int w, const vector<string>& floor_) {
    vector<int> id(h * w, -1);
    int darks = 0, lights = 0;
    for (int r = 0; r < h; r++)
        for (int c = 0; c < w; c++)
            if (floor_[r][c] == '.') id[r * w + c] = (r + c) % 2 == 0 ? darks++ : lights++;
    if (darks != lights) return -1;
    int n = darks;
    nearTo.assign(n, {});
    after.assign(n, {});
    for (int r = 0; r < h; r++)
        for (int c = 0; c < w; c++) {
            if (floor_[r][c] != '.' || (r + c) % 2) continue;
            int u = id[r * w + c];
            if (r + 1 < h && id[(r + 1) * w + c] >= 0) nearTo[u].push_back(id[(r + 1) * w + c]);
            if (r > 0 && id[(r - 1) * w + c] >= 0) nearTo[u].push_back(id[(r - 1) * w + c]);
            if (c + 1 < w && id[r * w + c + 1] >= 0) nearTo[u].push_back(id[r * w + c + 1]);
            if (c > 0 && id[r * w + c - 1] >= 0) nearTo[u].push_back(id[r * w + c - 1]);
        }
    mate.assign(n, -1);
    owner_.assign(n, -1);
    int matched = 0;
    while (true) {
        layer_.assign(n, -1);
        vector<int> q;
        for (int u = 0; u < n; u++)
            if (mate[u] < 0) layer_[u] = 0, q.push_back(u);
        for (size_t i = 0; i < q.size(); i++)
            for (int v : nearTo[q[i]]) {
                int z = owner_[v];
                if (z >= 0 && layer_[z] < 0) layer_[z] = layer_[q[i]] + 1, q.push_back(z);
            }
        ptr_.assign(n, 0);
        int gained = 0;
        for (int u = 0; u < n; u++)
            if (mate[u] < 0 && climb(u)) gained++;
        if (!gained) break;
        matched += gained;
    }
    if (matched < n) return -1;
    for (int u = 0; u < n; u++)
        for (int v : nearTo[u])
            if (owner_[v] != u) after[u].push_back(owner_[v]);  // viz: link
    order_.assign(n, 0);
    low_.assign(n, 0);
    comp_.assign(n, -1);
    reach_.reserve(n);
    total_ = 0;
    for (int u = 0; u < n; u++)
        if (!order_[u]) walk(u);
    return total_;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w;
    cin >> h >> w;
    vector<string> floor_(h);
    for (auto& row : floor_) cin >> row;
    cout << goodSpots(h, w, floor_) << '\n';
    return 0;
}
