#include <bits/stdc++.h>
using namespace std;

// p[i] is the cave from which cave i was dug, a[i] the need of its drill, b[i] the loss for each tunnel.
// Return the answers for the caves 1..n, with 0 in front.
vector<long long> pressureNeeded(int n, const vector<int>& p, const vector<long long>& a, const vector<long long>& b) {
    vector<long long> need = a;
    // The parts of the mine lie one after another. A part: its caves (a cave comes after the one above it), the
    // index of the cave above each one, and the indices in order of the loss.
    vector<int> cave(2 * n + 2), up(2 * n + 2), order(2 * n + 2), parts = {n};
    for (int i = 0; i < n; i++) {
        cave[i] = i + 1;
        up[i] = i == 0 ? 0 : p[i + 1] - 1;
        order[i] = i;
    }
    sort(order.begin(), order.begin() + n, [&](int i, int j) { return b[i + 1] < b[j + 1]; });
    vector<int> size(n), side(n), dist(n), index(n), oldCave, oldUp, oldOrder;
    vector<long long> steep[2], low[2], best[2];
    for (int g = 0; g < 2; g++) {
        steep[g].resize(n);
        low[g].resize(n);
        best[g].resize(n + 1);
    }
    int used = n;
    while (!parts.empty()) {
        int m = parts.back();
        parts.pop_back();
        used -= m;
        if (m == 2) {
            int u = cave[used], v = cave[used + 1];
            need[u] = max(need[u], a[v] + b[v]);
            need[v] = max(need[v], a[u] + b[u]);  // viz: pair
            continue;
        }
        oldCave.assign(cave.begin() + used, cave.begin() + used + m);
        oldUp.assign(up.begin() + used, up.begin() + used + m);
        oldOrder.assign(order.begin() + used, order.begin() + used + m);
        fill(size.begin(), size.begin() + m, 1);
        fill(dist.begin(), dist.begin() + m, 0);
        fill(side.begin(), side.begin() + m, 0);
        int c = m - 1;
        while (size[c] * 2 < m) {
            size[oldUp[c]] += size[c];
            c--;
        }
        // Two groups of branches around cave c: the branch above c is in group 0.
        int d = 0;
        for (int x = c; x != 0;) {
            x = oldUp[x];
            dist[x] = ++d;
        }
        side[c] = 2;
        int load[2] = {m - size[c], 0}, deep[2] = {d, 0};
        for (int i = 0; i < m; i++) {
            if (i == c || dist[i] > 0) continue;  // c and the caves above it are done
            int x = oldUp[i];
            if (x == c) {
                side[i] = load[0] <= load[1] ? 0 : 1;
                load[side[i]] += size[i];
                dist[i] = 1;
            } else {
                side[i] = side[x];
                dist[i] = dist[x] + 1;
            }
            deep[side[i]] = max(deep[side[i]], dist[i]);
        }
        // The upper border of the lines need = steep * x + low, for x tunnels on the other side of c.
        int lines[2] = {0, 0};
        for (int i : oldOrder) {
            if (i == c) continue;
            auto &ks = steep[side[i]], &ms = low[side[i]];
            int& s = lines[side[i]];
            long long k = b[oldCave[i]], y = a[oldCave[i]] + k * dist[i];
            if (s > 0 && ks[s - 1] == k && ms[s - 1] >= y) continue;
            while (s > 0 && ms[s - 1] <= y) s--;
            while (s > 1 && (ms[s - 2] - ms[s - 1]) * (k - ks[s - 1]) >= (ms[s - 1] - y) * (ks[s - 1] - ks[s - 2])) s--;
            ks[s] = k;
            ms[s] = y;
            s++;
        }
        for (int g = 0; g < 2; g++) {
            const auto &ks = steep[g], &ms = low[g];
            int t = 0;
            for (int x = 1; x <= deep[1 - g]; x++) {
                while (t + 1 < lines[g] && ks[t + 1] * x + ms[t + 1] >= ks[t] * x + ms[t]) t++;
                best[1 - g][x] = ks[t] * x + ms[t];
            }
        }
        for (int i = 0; i < m; i++) {
            if (i != c) need[oldCave[i]] = max(need[oldCave[i]], best[side[i]][dist[i]]);
        }
        int kept[2] = {0, 0};
        for (int g = 0; g < 2; g++) {
            int at = used;
            for (int i = 0; i < m; i++) {
                if (side[i] == 1 - g) continue;
                index[i] = kept[g];
                cave[used + kept[g]] = oldCave[i];
                up[used + kept[g]] = kept[g] == 0 ? 0 : index[oldUp[i]];
                kept[g]++;
            }
            for (int i : oldOrder) {
                if (side[i] != 1 - g) order[at++] = index[i];
            }
            used += kept[g];
        }
        parts.insert(parts.end(), kept, kept + 2);  // viz: split
    }
    return need;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1, 0);
    vector<long long> a(n + 1, 0), b(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> p[i];
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int i = 1; i <= n; i++) cin >> b[i];
    vector<long long> answers = pressureNeeded(n, p, a, b);
    for (int i = 1; i <= n; i++) cout << answers[i] << (i < n ? ' ' : '\n');
    return 0;
}
