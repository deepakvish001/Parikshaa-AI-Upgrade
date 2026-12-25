#include <bits/stdc++.h>
using namespace std;

const long long NO_PLAN = -1000000000000000000LL;

// Two leftist heaps over the offices: side 0 has the smallest gain on top, side 1 the largest.
struct Heaps {
    vector<int> key[2], kid[2][2], dist[2];

    Heaps(int n, const vector<int>& gain) {
        for (int side = 0; side < 2; side++) {
            key[side] = gain;
            if (side == 1) for (int& x : key[side]) x = -x;
            kid[side][0].assign(n + 1, 0);
            kid[side][1].assign(n + 1, 0);
            dist[side].assign(n + 1, 1);
            dist[side][0] = 0;
        }
    }

    int join(int side, int x, int y) {
        if (!x || !y) return x + y;
        if (key[side][y] < key[side][x]) swap(x, y);
        int right = join(side, kid[side][1][x], y);
        int left = kid[side][0][x];
        if (dist[side][left] < dist[side][right]) swap(left, right);
        kid[side][0][x] = left;
        kid[side][1][x] = right;
        dist[side][x] = dist[side][right] + 1;
        return x;
    }

    int pop(int side, int& root) {
        int x = root;
        root = join(side, kid[side][0][x], kid[side][1][x]);
        return x;
    }
};

// All vectors are 1-based (index 0 is not used). Return the total or NO_PLAN.
long long bestStalls(int n, const vector<int>& parent, const vector<int>& gain, const vector<int>& lo,
                     const vector<int>& hi) {
    Heaps heaps(n, gain);
    vector<int> low(n + 1, 0), high(n + 1, 0), gone(n + 1, 0), least(n + 1, 0), most(n + 1, 0);
    long long fixed = 0;
    for (int v = n; v >= 1; v--) {
        int smallest = heaps.join(0, low[v], v), largest = heaps.join(1, high[v], v);
        most[v]++;
        if (lo[v] > most[v] || hi[v] < least[v]) return NO_PLAN;
        while (most[v] - least[v] > hi[v]) {
            int x = heaps.pop(0, smallest);
            if (gone[x]) continue;
            gone[x] = 1;
            most[v]--;
        }
        while (least[v] < lo[v]) {
            int x = heaps.pop(1, largest);
            if (gone[x]) continue;
            gone[x] = 1;
            fixed += gain[x];
            least[v]++;
        }
        int up = parent[v];
        most[up] += most[v];
        low[up] = heaps.join(0, low[up], smallest);
        high[up] = heaps.join(1, high[up], largest);
        least[up] += least[v];  // viz: office
    }
    for (int v = 1; v <= n; v++) {
        if (!gone[v] && gain[v] > 0) fixed += gain[v];
    }
    return fixed;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> parent(n + 1, 0), gain(n + 1, 0), lo(n + 1, 0), hi(n + 1, n);
    for (int v = 2; v <= n; v++) cin >> parent[v];
    for (int v = 1; v <= n; v++) cin >> gain[v];
    for (int j = 0; j < m; j++) {
        int v;
        cin >> v;
        cin >> lo[v] >> hi[v];
    }
    long long best = bestStalls(n, parent, gain, lo, hi);
    if (best == NO_PLAN) cout << "IMPOSSIBLE\n";
    else cout << best << '\n';
    return 0;
}
