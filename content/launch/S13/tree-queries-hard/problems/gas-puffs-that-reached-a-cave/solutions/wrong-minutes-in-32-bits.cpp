#include <bits/stdc++.h>
using namespace std;

vector<int> child, sibling;  // the caves dug from a cave, as a linked list
vector<int> sourceAt, askAt, older;  // the lines of a cave: its sources, its questions, and the next line of the same list
vector<int> gone, order, above, part;
vector<long long> far, puffs, keys, count_, minutes;
int len = 0;

// Puts u at the end of the list of caves if it can still be reached from v.
void reach(int u, int v, long long d) {
    if (u == 0 || u == above[v] || gone[u] == 1) return;
    above[u] = v;
    far[u] = d;
    order[len++] = u;
}

// Adds all caves behind those from place `at` on.
void spread(int at, const vector<int>& p, const vector<int>& w) {
    for (int i = at; i < len; i++) {
        int v = order[i];
        part[v] = 1;
        reach(p[v], v, far[v] + w[v]);
        for (int u = child[v]; u > 0; u = sibling[u]) reach(u, v, far[v] + w[u]);
    }
}

// Adds sign * (puffs from the sources in the caves at places from..len-1 to the questions there), all by way of the centre.
void settle(int from, int sign, const vector<array<int, 5>>& ops) {
    int m = 0, asked = 0;
    for (int i = from; i < len; i++) {
        int v = order[i];
        if (askAt[v] >= 0) asked = 1;
        for (int e = sourceAt[v]; e >= 0; e = older[e]) keys[m++] = 2 * (ops[e][1] + far[v]) + ops[e][0] - 1;
    }
    if (m == 0 || asked == 0) return;
    sort(keys.begin(), keys.begin() + m);
    for (int i = 0; i < m; i++) {
        long long bit = keys[i] % 2;
        count_[i + 1] = count_[i] + 1 - 2 * bit;
        minutes[i + 1] = (int)(unsigned)(minutes[i] + (1 - 2 * bit) * ((keys[i] - bit) / 2));
    }
    for (int i = from; i < len; i++) {
        int v = order[i];
        for (int e = askAt[v]; e >= 0; e = older[e]) {
            long long left = ops[e][1] - far[v];
            int lo = 0, hi = m;  // how many keys are at most 2 * left + 1
            while (lo < hi) {
                int mid = (lo + hi) >> 1;
                if (keys[mid] <= 2 * left + 1) lo = mid + 1;
                else hi = mid;
            }
            puffs[e] += sign * (count_[lo] * left - minutes[lo]);
        }
    }
}

// p[i] is the cave above cave i, w[i] the minutes a puff needs between them. ops[i] is {1, t, v}, {2, t, v} or {3, t, v}.
// Return the answers of the lines of kind 3, in order.
vector<long long> puffsArrived(int n, const vector<int>& p, const vector<int>& w, const vector<array<int, 5>>& ops) {
    int q = (int)ops.size();
    vector<long long> answers;
    child.assign(n + 1, 0);
    sibling.assign(n + 1, 0);
    sourceAt.assign(n + 1, -1);
    askAt.assign(n + 1, -1);
    older.assign(q, 0);
    gone.assign(n + 1, 0);
    order.assign(n + 1, 0);
    above.assign(n + 1, 0);
    part.assign(n + 1, 0);
    far.assign(n + 1, 0);
    puffs.assign(q, 0);
    keys.assign(q + 1, 0);
    count_.assign(q + 1, 0);
    minutes.assign(q + 1, 0);
    for (int v = 2; v <= n; v++) {
        sibling[v] = child[p[v]];
        child[p[v]] = v;
    }
    for (int e = 0; e < q; e++) {
        int v = ops[e][2];
        if (ops[e][0] == 3) {
            older[e] = askAt[v];
            askAt[v] = e;
        } else {
            older[e] = sourceAt[v];
            sourceAt[v] = e;
        }
        continue;  // viz: read
    }
    vector<int> starts(n + 1);
    int waiting = 0;
    starts[waiting++] = 1;
    while (waiting > 0) {
        int centre = starts[--waiting];
        order[0] = centre;
        above[centre] = 0;
        len = 1;
        spread(0, p, w);
        int all = len;
        for (int i = all - 1; i >= 0; i--) {
            int v = order[i];
            if (2 * part[v] >= all) {
                centre = v;  // the deepest cave with at least half of the caves below it
                break;
            }
            part[above[v]] += part[v];
        }
        gone[centre] = 1;
        order[0] = centre;
        above[centre] = 0;
        far[centre] = 0;
        len = 1;
        for (int k = child[centre], up = p[centre]; k > 0 || up > 0;) {
            int side = up > 0 ? up : k, at = len;
            long long d = up > 0 ? w[centre] : w[k];
            if (up > 0) up = 0;
            else k = sibling[k];
            reach(side, centre, d);
            if (len == at) continue;
            spread(at, p, w);
            starts[waiting++] = side;
            settle(at, -1, ops);
        }
        settle(0, 1, ops);
    }
    for (int e = 0; e < q; e++) {
        if (ops[e][0] != 3) continue;
        answers.push_back(puffs[e]);  // viz: ask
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
    vector<int> w(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> w[i];
    const int need[] = {0, 3, 3, 3};  // how many numbers a line of each kind has
    vector<array<int, 5>> ops(q, array<int, 5>{});
    for (auto& op : ops) {
        cin >> op[0];
        for (int j = 1; j < need[op[0]]; j++) cin >> op[j];
    }
    for (long long x : puffsArrived(n, p, w, ops)) cout << x << '\n';
    return 0;
}
