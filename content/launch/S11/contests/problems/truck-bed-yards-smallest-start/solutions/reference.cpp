#include <bits/stdc++.h>
using namespace std;

struct Step {
    long long a, lo, hi;
};

const long long FAR = 1000000000000000000LL;
const Step NOTHING = {0, -FAR, FAR};

// first f, then g
Step joinSteps(const Step& f, const Step& g) {
    return {f.a + g.a, std::min(g.hi, std::max(g.lo, f.lo + g.a)), std::min(g.hi, std::max(g.lo, f.hi + g.a))};
}

// a and h are indexed 1..n, ops holds {kind, p, r, s}. Return the answers of kind 2.
vector<long long> answerTrips(int n, const vector<int>& a, const vector<int>& h,
                              const vector<pair<int, int>>& roads, const vector<array<int, 4>>& ops) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : roads) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> parent(n + 1, 0), depth(n + 1, 0), order = {1}, sz(n + 1, 1), heavy(n + 1, 0), head(n + 1), pos(n + 1);
    for (size_t i = 0; i < order.size(); i++) {
        int w = order[i];
        for (int z : near[w])
            if (z != parent[w]) {
                parent[z] = w;
                depth[z] = depth[w] + 1;
                order.push_back(z);
            }
    }
    for (int i = n - 1; i > 0; i--) {
        int w = order[i], p = parent[w];
        sz[p] += sz[w];
        if (!heavy[p] || sz[w] > sz[heavy[p]]) heavy[p] = w;
    }
    int used = 0;
    for (int w : order)
        if (w == 1 || heavy[parent[w]] != w)
            for (int z = w; z; z = heavy[z]) {
                head[z] = w;
                pos[z] = used++;
            }
    int base = 1;
    while (base < n) base *= 2;
    vector<Step> down(2 * base, NOTHING), up(2 * base, NOTHING);
    for (int w = 1; w <= n; w++) down[base + pos[w]] = up[base + pos[w]] = {a[w], 0, h[w]};
    for (int i = base - 1; i > 0; i--) {
        down[i] = joinSteps(down[2 * i], down[2 * i + 1]);
        up[i] = joinSteps(up[2 * i + 1], up[2 * i]);
    }
    auto stretch = [&](int left, int right, bool backwards) {
        Step low = NOTHING, high = NOTHING;
        for (left += base, right += base + 1; left < right; left >>= 1, right >>= 1) {
            if (left & 1) {
                low = backwards ? joinSteps(up[left], low) : joinSteps(low, down[left]);
                left++;
            }
            if (right & 1) {
                --right;
                high = backwards ? joinSteps(high, up[right]) : joinSteps(down[right], high);
            }
        }
        return backwards ? joinSteps(high, low) : joinSteps(low, high);
    };
    vector<long long> answers;
    for (auto [kind, p, r, s] : ops) {
        if (kind == 1) {
            int i = base + pos[p];
            down[i] = up[i] = {r, 0, s};
            for (i >>= 1; i; i >>= 1) {
                down[i] = joinSteps(down[2 * i], down[2 * i + 1]);
                up[i] = joinSteps(up[2 * i + 1], up[2 * i]);  // viz: change
            }
            continue;
        }
        int u = p, v = r;
        Step first = NOTHING, last = NOTHING;
        while (head[u] != head[v]) {
            if (depth[head[u]] >= depth[head[v]]) {
                first = joinSteps(first, stretch(pos[head[u]], pos[u], true));
                u = parent[head[u]];
            } else {
                last = joinSteps(stretch(pos[head[v]], pos[v], false), last);
                v = parent[head[v]];
            }
        }
        if (depth[u] >= depth[v]) first = joinSteps(first, stretch(pos[v], pos[u], true));
        else first = joinSteps(first, stretch(pos[u], pos[v], false));
        Step all = joinSteps(first, last);
        answers.push_back(all.hi < s ? -1 : all.lo >= s ? 0 : std::max(0LL, s - all.a));  // viz: trip
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n + 1), h(n + 1);
    for (int w = 1; w <= n; w++) cin >> a[w];
    for (int w = 1; w <= n; w++) cin >> h[w];
    vector<pair<int, int>> roads(n - 1);
    for (auto& e : roads) cin >> e.first >> e.second;
    vector<array<int, 4>> ops(q);
    for (auto& o : ops) cin >> o[0] >> o[1] >> o[2] >> o[3];
    for (long long x : answerTrips(n, a, h, roads, ops)) cout << x << '\n';
    return 0;
}
