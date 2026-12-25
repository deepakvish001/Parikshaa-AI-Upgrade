#include <bits/stdc++.h>
using namespace std;

vector<int> under, top, first;  // of a cave: caves in its part (with itself), the head of its chain, its number in the walk order

// Numbers the caves 1..n so that a chain and the part below a cave are both blocks.
void numberCaves(int n, const vector<int>& p) {
    under.assign(n + 1, 1);
    top.assign(n + 1, 0);
    first.assign(n + 1, 1);
    vector<int> heavy(n + 1);
    vector<int> free(n + 1);
    under[0] = 0;
    for (int v = n; v > 1; v--) under[p[v]] += under[v];
    for (int v = 2; v <= n; v++) {
        if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
    }
    for (int v = 1; v <= n; v++) {
        top[v] = v;
        if (v > 1 && heavy[p[v]] == v) {
            top[v] = top[p[v]];
            first[v] = first[p[v]] + 1;
        } else if (v > 1) {
            first[v] = free[p[v]];
            free[p[v]] += under[v];
        }
        free[v] = first[v] + 1 + under[heavy[v]];
    }
}
vector<long long> turnsAt, tops;  // Fenwick trees: route differences, and additions to whole parts

void add(vector<long long>& tree, int n, int i, long long x) {
    for (; i <= n; i += i & -i) tree[i] += x;
}

long long prefix(vector<long long>& tree, int i) {
    long long s = 0;
    for (; i > 0; i &= i - 1) s += tree[i];
    return s;
}

void wholePart(int n, int w, long long x) {
    add(tops, n, first[w], x);
    add(tops, n, first[w] + under[w], -x);
}

// The dust in all caves from cave 1 down to w.
long long fromMouth(int w) {
    if (w == 0) return 0;
    long long drilled = prefix(turnsAt, first[w] + under[w] - 1) - prefix(turnsAt, first[w] - 1);
    return prefix(tops, first[w]) - drilled;
}

// p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, x} or {2, u, v}.
// Return the answers of the lines of kind 2, in order.
vector<long long> dustOnRoute(int n, const vector<int>& p, const vector<array<int, 5>>& ops) {
    int q = (int)ops.size();
    vector<long long> answers;
    numberCaves(n, p);
    turnsAt.assign(n + 2, 0);
    tops.assign(n + 2, 0);
    for (int t = 0; t < q; t++) {
        int a = ops[t][1], b = ops[t][2], u = a, v = b;
        while (top[u] != top[v]) {
            if (top[u] > top[v]) u = p[top[u]];
            else v = p[top[v]];
        }
        int high = u < v ? u : v;  // the highest cave of the route
        int above = p[high];
        if (ops[t][0] == 1) {
            long long x = ops[t][3];
            add(turnsAt, n, first[a], x);
            add(turnsAt, n, first[b], x);
            add(turnsAt, n, first[high], -x);
            wholePart(n, high, x);
            if (above > 0) add(turnsAt, n, first[above], -x);
            if (above > 0) wholePart(n, above, x);
            continue;  // viz: change
        }
        answers.push_back(fromMouth(a) + fromMouth(b) - fromMouth(high) - fromMouth(above));  // viz: ask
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
    const int need[] = {0, 4, 3};  // how many numbers a line of each kind has
    vector<array<int, 5>> ops(q, array<int, 5>{});
    for (auto& op : ops) {
        cin >> op[0];
        for (int j = 1; j < need[op[0]]; j++) cin >> op[j];
    }
    for (long long x : dustOnRoute(n, p, ops)) cout << x << '\n';
    return 0;
}
