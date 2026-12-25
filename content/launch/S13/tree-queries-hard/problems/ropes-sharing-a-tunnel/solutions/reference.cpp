#include <bits/stdc++.h>
using namespace std;

vector<int> up, heavy, top, pos;  // of a cave: where it was dug from, the next cave of its chain, the head of its chain, its place in the order of chains
vector<int> starts, stops;  // Fenwick trees: where the pieces of ropes begin and end
vector<int> bend;  // of a head: the ropes that go on upwards after its tunnel
vector<long long> pairKey;  // a hash table: two caves dug from one cave, and the ropes that go up from one and down to the other
vector<int> pairRopes;
int caves, met;

void add(vector<int>& tree, int i, int s) {
    for (; i <= caves; i += i & -i) tree[i] += s;
}

int sum(vector<int>& tree, int i) {
    int s = 0;
    for (; i > 0; i &= i - 1) s += tree[i];
    return s;
}

int slot(long long key) {
    int i = (int)(key % 131071);
    while (pairKey[i] != 0 && pairKey[i] != key) i = i == 131070 ? 0 : i + 1;
    return i;
}

// One piece of a chain. s is 1 for a new rope, -1 for a rope that goes away, 0 for a lift.
void piece(int i, int j, int s) {
    if (s == 0) {
        met += sum(starts, j) - sum(stops, i - 1);
    } else {
        add(starts, i, s);
        add(stops, j, s);
    }
}

// The way from x up to l. Returns the last cave before l, or 0 when x is l.
int climb(int x, int l, int s) {
    int last = 0;
    while (top[x] != top[l]) {
        last = top[x];
        piece(pos[last], pos[x], s);
        x = up[last];
        if (x != l) {
            if (s == 0) met -= bend[last];
            bend[last] += s;
        }
    }
    if (x != l) {
        piece(pos[l] + 1, pos[x], s);
        last = heavy[l];
    }
    return last;
}

void pass(int u, int v, int s) {
    int x = u, y = v;
    while (top[x] != top[y]) {
        if (top[x] > top[y]) {
            x = up[top[x]];
        } else {
            y = up[top[y]];
        }
    }
    int l = pos[x] < pos[y] ? x : y;
    long long one = climb(u, l, s), two = climb(v, l, s);
    if (one == 0 || two == 0) return;
    long long key = one < two ? one * (caves + 1) + two : two * (caves + 1) + one;
    int i = slot(key);
    if (s == 0) {
        met -= pairRopes[i];
    } else {
        pairKey[i] = key;
        pairRopes[i] += s;
    }
}

// p[i] is the cave from which cave i was dug. ops[i] is {1, u, v}, {2, i} or {3, u, v}.
// Return the answers in order.
vector<int> ropesMet(int n, const vector<int>& p, const vector<array<int, 5>>& ops) {
    int q = (int)ops.size();
    vector<int> answers;
    caves = n;
    vector<int> under(n + 1);
    up.assign(n + 1, 0);
    heavy.assign(n + 1, 0);
    top.assign(n + 1, 0);
    pos.assign(n + 1, 0);
    starts.assign(n + 1, 0);
    stops.assign(n + 1, 0);
    bend.assign(n + 1, 0);
    pairKey.assign(131071, 0);
    pairRopes.assign(131071, 0);
    for (int v = n; v > 1; v--) {
        up[v] = p[v];
        under[v]++;
        under[p[v]] += under[v];
    }
    for (int v = 2; v <= n; v++) {
        if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
    }
    int places = 0;
    for (int h = 1; h <= n; h++) {
        if (top[h] != 0) continue;
        for (int v = h; v != 0; v = heavy[v]) {
            top[v] = h;
            pos[v] = ++places;
        }
    }
    for (int t = 0; t < q; t++) {
        int kind = ops[t][0], u = ops[t][1];
        if (kind == 1) {
            pass(u, ops[t][2], 1);  // viz: rope
        } else if (kind == 2) {
            pass(ops[u - 1][1], ops[u - 1][2], -1);  // viz: off
        } else {
            met = 0;
            pass(u, ops[t][2], 0);
            answers.push_back(met);  // viz: ask
        }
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
    const int need[] = {0, 3, 2, 3};  // how many numbers a line of each kind has
    vector<array<int, 5>> ops(q, array<int, 5>{});
    for (auto& op : ops) {
        cin >> op[0];
        for (int j = 1; j < need[op[0]]; j++) cin >> op[j];
    }
    for (auto x : ropesMet(n, p, ops)) cout << x << '\n';
    return 0;
}
