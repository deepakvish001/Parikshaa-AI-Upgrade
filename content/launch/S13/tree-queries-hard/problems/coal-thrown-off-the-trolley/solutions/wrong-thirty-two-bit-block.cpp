#include <bits/stdc++.h>
using namespace std;

vector<int> top, place, base, width;  // of a cave: the head of its chain, its place there; of a head: where its tree starts, its leaves

// Cuts the mine into heavy chains and returns the cells that all their trees need.
int cutIntoChains(int n, const vector<int>& p) {
    vector<int> under(n + 1, 1);
    vector<int> heavy(n + 1);
    vector<int> len(n + 1);
    top.assign(n + 1, 0);
    place.assign(n + 1, 0);
    base.assign(n + 1, 0);
    width.assign(n + 1, 1);
    for (int v = n; v > 1; v--) under[p[v]] += under[v];
    for (int v = 2; v <= n; v++) {
        if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
    }
    for (int v = 1; v <= n; v++) {
        if (v > 1 && heavy[p[v]] == v) {
            top[v] = top[p[v]];
            place[v] = place[p[v]] + 1;
        } else {
            top[v] = v;
        }
        len[top[v]]++;
    }
    int cells = 0;
    for (int v = 1; v <= n; v++) {
        if (top[v] != v) continue;
        while (width[v] < len[v]) width[v] *= 2;
        base[v] = cells;
        cells += 2 * width[v];
    }
    return cells;
}
vector<long long> total, goDown, goUp;  // of a block: coal added, the limit when it is crossed downwards, and upwards
vector<int> markA, markC;  // numbers set on the whole block and not yet passed to its halves, or -1
long long load = 0, given = 0;

void cover(int cell, int k, int a, int c) {
    total[cell] = (int)((unsigned)k * (unsigned)a);
    goDown[cell] = c;
    goUp[cell] = c;
    markA[cell] = a;
    markC[cell] = c;
}

void push(int b, int x, int half) {
    if (markA[b + x] >= 0) {
        cover(b + 2 * x, half, markA[b + x], markC[b + x]);
        cover(b + 2 * x + 1, half, markA[b + x], markC[b + x]);
        markA[b + x] = -1;
    }
}

void paint(int b, int x, int lo, int hi, int i, int j, int a, int c) {
    if (i <= lo && hi <= j) {
        cover(b + x, hi - lo + 1, a, c);
        return;
    }
    int mid = (lo + hi) >> 1;
    push(b, x, mid - lo + 1);
    if (i <= mid) paint(b, 2 * x, lo, mid, i, j, a, c);
    if (j > mid) paint(b, 2 * x + 1, mid + 1, hi, i, j, a, c);
    int l = b + 2 * x, r = l + 1;
    total[b + x] = total[l] + total[r];
    goDown[b + x] = min(goDown[l] + total[r], goDown[r]);
    goUp[b + x] = min(goUp[r] + total[l], goUp[l]);
}

void ride(int b, int x, int lo, int hi, int i, int j, int up) {
    if (i <= lo && hi <= j) {
        load = min(load + total[b + x], up == 1 ? goUp[b + x] : goDown[b + x]);
        given += total[b + x];
        return;
    }
    int mid = (lo + hi) >> 1;
    push(b, x, mid - lo + 1);
    if (up == 1) {
        if (j > mid) ride(b, 2 * x + 1, mid + 1, hi, i, j, up);
        if (i <= mid) ride(b, 2 * x, lo, mid, i, j, up);
    } else {
        if (i <= mid) ride(b, 2 * x, lo, mid, i, j, up);
        if (j > mid) ride(b, 2 * x + 1, mid + 1, hi, i, j, up);
    }
}

// p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, a, c} or {2, u, v, x}.
// Return the answers of the lines of kind 2, in order.
vector<long long> coalThrown(int n, const vector<int>& p, const vector<array<int, 5>>& ops) {
    int q = (int)ops.size();
    vector<long long> answers;
    int cells = cutIntoChains(n, p);
    total.assign(cells, 0);
    goDown.assign(cells, 1000000000000000);
    goUp.assign(cells, 1000000000000000);
    markA.assign(cells, -1);
    markC.assign(cells, 0);
    vector<int> from(64);  // the pieces of the way down: chain, first place, last place
    vector<int> first(64);
    vector<int> last(64);
    for (int t = 0; t < q; t++) {
        int kind = ops[t][0], u = ops[t][1], v = ops[t][2], downs = 0;
        int a = ops[t][3], c = ops[t][4];
        if (kind == 2) {
            load = a;
            given = 0;
        }
        while (1 == 1) {
            int h = top[u], g = top[v];
            if (h != g && h < g) {
                from[downs] = g;
                first[downs] = 0;
                last[downs++] = place[v];
                v = p[g];
                continue;
            }
            int i = h == g ? place[v] : 0;
            if (h == g && place[u] < place[v]) {
                from[downs] = h;
                first[downs] = place[u];
                last[downs++] = place[v];
                break;
            }
            if (kind == 1) paint(base[h], 1, 0, width[h] - 1, i, place[u], a, c);
            else ride(base[h], 1, 0, width[h] - 1, i, place[u], 1);
            if (h == g) break;
            u = p[h];
        }
        for (int d = downs - 1; d >= 0; d--) {
            int h = from[d];
            if (kind == 1) paint(base[h], 1, 0, width[h] - 1, first[d], last[d], a, c);
            else ride(base[h], 1, 0, width[h] - 1, first[d], last[d], 0);
        }
        if (kind == 1) continue;  // viz: change
        answers.push_back(a + given - load);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> p[i];
    const int need[] = {0, 5, 4};  // how many numbers a line of each kind has
    vector<array<int, 5>> ops(q, array<int, 5>{});
    for (auto& op : ops) {
        cin >> op[0];
        for (int j = 1; j < need[op[0]]; j++) cin >> op[j];
    }
    for (long long x : coalThrown(n, p, ops)) cout << x << '\n';
    return 0;
}
