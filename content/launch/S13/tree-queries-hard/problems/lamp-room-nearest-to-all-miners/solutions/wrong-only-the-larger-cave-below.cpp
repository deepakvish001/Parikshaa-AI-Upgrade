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
vector<int> caveAt;
vector<long long> steps, shifts;  // Fenwick trees: prefix(i) = i * (sum of steps) - (sum of shifts)

void addFrom(int n, int i, long long x) {
    long long shift = x * (i - 1);
    for (; i <= n; i += i & -i) {
        steps[i] += x;
        shifts[i] += shift;
    }
}

long long prefix(int i) {
    long long a = 0, b = 0;
    for (int k = i; k > 0; k &= k - 1) {
        a += steps[k];
        b += shifts[k];
    }
    return a * i - b;
}

// The miners in the part below v.
long long part(int v) {
    return prefix(first[v] + under[v] - 1) - prefix(first[v] - 1);
}

// p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, x}, {2, v, x} or {3}.
// Return the answers of the lines of kind 3, in order.
vector<int> lampRoom(int n, const vector<int>& p, const vector<array<int, 5>>& ops) {
    int q = (int)ops.size();
    vector<int> answers;
    numberCaves(n, p);
    caveAt.assign(n + 1, 0);
    for (int v = 1; v <= n; v++) caveAt[first[v]] = v;
    steps.assign(n + 2, 0);
    shifts.assign(n + 2, 0);
    long long total = 0;
    for (int t = 0; t < q; t++) {
        if (ops[t][0] == 1) {
            int u = ops[t][1], v = ops[t][2], x = ops[t][3];
            while (1 == 1) {
                if (top[u] < top[v] || (top[u] == top[v] && first[u] < first[v])) {
                    int other = u;
                    u = v;
                    v = other;
                }
                int same = top[u] == top[v] ? 1 : 0;
                int i = same == 1 ? first[v] : first[top[u]];
                addFrom(n, i, x);
                addFrom(n, first[u] + 1, -x);
                total += (long long)x * (first[u] - i + 1);
                if (same == 1) break;
                u = p[top[u]];
            }
            continue;  // viz: route
        }
        if (ops[t][0] == 2) {
            int v = ops[t][1], x = ops[t][2];
            addFrom(n, first[v], x);
            addFrom(n, first[v] + under[v], -x);
            total += (long long)x * under[v];
            continue;  // viz: part
        }
        int room = 1;
        if (total > 0) {
            // the first number whose prefix holds more than half of the miners
            int at = 0;
            long long a = 0, b = 0;
            for (int step = 1 << 16; step > 0; step >>= 1) {
                int to = at + step;
                if (to <= n && 2 * ((a + steps[to]) * to - b - shifts[to]) <= total) {
                    at = to;
                    a += steps[to];
                    b += shifts[to];
                }
            }
            int v = 1;
        while (v < n && first[v] < n && top[caveAt[first[v] + 1]] == top[v]) v = caveAt[first[v] + 1];
            while (2 * part(top[v]) <= total) v = p[top[v]];
            int lo = first[top[v]], hi = first[v];
            while (lo < hi) {
                int mid = (lo + hi + 1) >> 1;
                if (2 * part(caveAt[mid]) > total) lo = mid;
                else hi = mid - 1;
            }
            room = caveAt[lo];
        }
        answers.push_back(room);  // viz: ask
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
    const int need[] = {0, 4, 3, 1};  // how many numbers a line of each kind has
    vector<array<int, 5>> ops(q, array<int, 5>{});
    for (auto& op : ops) {
        cin >> op[0];
        for (int j = 1; j < need[op[0]]; j++) cin >> op[j];
    }
    for (int x : lampRoom(n, p, ops)) cout << x << '\n';
    return 0;
}
