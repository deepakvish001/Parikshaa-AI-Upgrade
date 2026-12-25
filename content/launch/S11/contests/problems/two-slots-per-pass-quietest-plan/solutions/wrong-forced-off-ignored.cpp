#include <bits/stdc++.h>
using namespace std;

static bool possible(int limit, int n, const vector<long long>& start, const vector<long long>& fin,
                     const vector<int>& noise, const vector<int>& order) {
    for (int i = 0; i < n; i++)
        if (noise[2 * i] > limit && noise[2 * i + 1] > limit) return false;
    vector<int> live;
    vector<long long> starts;
    for (int w : order)
        if (noise[w] <= limit) {
            live.push_back(w);
            starts.push_back(start[w]);
        }
    int m = live.size(), total = 2 * n + 2 * m;
    auto none = [&](int v) { return v < m ? 2 * n + v : live[v - m] ^ 1; };
    auto some = [&](int v) { return v < m ? 2 * n + m + v : live[v - m]; };
    vector<int> from, to;
    auto edge = [&](int x, int y) {
        from.push_back(x);
        to.push_back(y);
    };
    for (int v = 1; v < m; v++)
        for (int c = 2 * v; c <= 2 * v + 1; c++) {
            edge(none(v), none(c));
            edge(some(c), some(v));
        }
    for (int w = 0; w < 2 * n; w++)
        if (noise[w] > limit && n < 0) edge(w, w ^ 1);
    for (int i = 0; i < m; i++) {
        int w = live[i];
        int left = i + 1 + m;
        int right = upper_bound(starts.begin(), starts.end(), fin[w]) - starts.begin() + m;
        auto clash = [&](int v) {
            edge(w, none(v));
            edge(some(v), w ^ 1);
        };
        for (; left < right; left >>= 1, right >>= 1) {
            if (left & 1) clash(left++);
            if (right & 1) clash(--right);
        }
    }
    vector<int> head(total + 1, 0), next(to.size());
    for (int x : from) head[x + 1]++;
    for (int i = 0; i < total; i++) head[i + 1] += head[i];
    vector<int> at(head.begin(), head.end() - 1);
    for (size_t e = 0; e < to.size(); e++) next[at[from[e]]++] = to[e];
    at.assign(head.begin(), head.end() - 1);
    vector<int> seen(total), low(total), comp(total, -1), st, path;
    int clock = 0, parts = 0;
    for (int root = 0; root < total; root++) {
        if (seen[root]) continue;
        seen[root] = low[root] = ++clock;
        st.push_back(root);
        path.push_back(root);
        while (!path.empty()) {
            int x = path.back();
            if (at[x] < head[x + 1]) {
                int y = next[at[x]++];
                if (!seen[y]) {
                    seen[y] = low[y] = ++clock;
                    st.push_back(y);
                    path.push_back(y);
                } else if (comp[y] < 0) low[x] = min(low[x], seen[y]);
                continue;
            }
            path.pop_back();
            if (!path.empty()) low[path.back()] = min(low[path.back()], low[x]);
            if (low[x] == seen[x]) {
                int y;
                do {
                    y = st.back();
                    st.pop_back();
                    comp[y] = parts;
                } while (y != x);
                parts++;
            }
        }
    }
    for (int i = 0; i < n; i++)
        if (comp[2 * i] == comp[2 * i + 1]) return false;
    for (int v = 1; v < m; v++)
        if (comp[2 * n + v] == comp[2 * n + m + v]) return false;
    return true;
}

// passes[i] = {d, a, p, b, q}. Return the smallest possible largest noise, or -1.
int minNoise(int n, const vector<array<int, 5>>& passes) {
    vector<long long> start(2 * n), fin(2 * n);
    vector<int> noise(2 * n), order(2 * n);
    for (int i = 0; i < n; i++)
        for (int side = 0; side < 2; side++) {
            int w = 2 * i + side;
            start[w] = passes[i][1 + 2 * side];
            fin[w] = start[w] + passes[i][0] - 1;
            noise[w] = passes[i][2 + 2 * side];
        }
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), [&](int x, int y) { return start[x] < start[y]; });
    vector<int> values = noise;
    sort(values.begin(), values.end());
    int lo = 0, hi = values.size() - 1;
    if (!possible(values[hi], n, start, fin, noise, order)) return -1;  // viz: all
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (possible(values[mid], n, start, fin, noise, order)) hi = mid;  // viz: try
        else lo = mid + 1;
    }
    return values[lo];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 5>> passes(n);
    for (auto& row : passes)
        for (int& x : row) cin >> x;
    cout << minNoise(n, passes) << '\n';
    return 0;
}
