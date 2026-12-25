#include <bits/stdc++.h>
using namespace std;

namespace chain {
const int CAP = 400000;
int L[CAP], R[CAP], P[CAP], start[CAP], len[CAP], total[CAP], turned[CAP], lazyf[CAP], cnt = 0;
unsigned pri[CAP];
mt19937 rng(12345);
int make(int s, int c) {
    int t = ++cnt;
    pri[t] = rng();
    start[t] = s;
    len[t] = total[t] = c;
    return t;
}
void pull(int t) {
    total[t] = total[L[t]] + total[R[t]] + len[t];
    P[L[t]] = t;
    P[R[t]] = t;
}
void push(int t) {
    if (lazyf[t]) {
        swap(L[t], R[t]);
        turned[t] ^= 1;
        lazyf[L[t]] ^= 1;
        lazyf[R[t]] ^= 1;
        lazyf[t] = 0;
    }
}
int join(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    if (pri[a] < pri[b]) {
        push(a);
        R[a] = join(R[a], b);
        pull(a);
        return a;
    }
    push(b);
    L[b] = join(a, L[b]);
    pull(b);
    return b;
}
pair<int, int> split(int t, int k) {
    if (!t) return {0, 0};
    push(t);
    int before = total[L[t]];
    if (k <= before) {
        auto s = split(L[t], k);
        L[t] = s.second;
        pull(t);
        return {s.first, t};
    }
    if (k >= before + len[t]) {
        auto s = split(R[t], k - before - len[t]);
        R[t] = s.first;
        pull(t);
        return {t, s.second};
    }
    int o = k - before, rest = len[t] - o, other;
    if (turned[t]) {
        other = make(start[t], rest);
        start[t] += rest;
    } else {
        other = make(start[t] + o, rest);
    }
    turned[other] = turned[t];
    len[t] = o;
    int tail = R[t];
    R[t] = 0;
    pull(t);
    return {t, join(other, tail)};
}
}

// Each order is {type, a, b, c}. Return the answers to types 3 and 4.
vector<int> chainAnswers(int n, const vector<array<int, 4>>& orders) {
    using namespace chain;
    map<int, int> nodeOf;
    for (auto& o : orders)
        if (o[0] == 4) nodeOf[o[1]] = 0;
    int root = 0;
    long long at = 1;
    for (auto& kv : nodeOf) {
        int x = kv.first;
        if (x > at) root = join(root, make(at, x - at));
        kv.second = make(x, 1);
        root = join(root, kv.second);
        at = (long long)x + 1;
    }
    if (at <= n) root = join(root, make(at, n - at + 1));
    vector<int> answers;
    for (auto& o : orders) {  // viz: order
        if (o[0] == 1) {
            auto x = split(root, o[1] - 1);
            auto y = split(x.second, o[2] - o[1] + 1);
            lazyf[y.first] ^= 1;
            root = join(join(x.first, y.first), y.second);
        } else if (o[0] == 2) {
            auto x = split(root, o[1] - 1);
            auto y = split(x.second, o[2] - o[1] + 1);
            int k = o[3] > o[2] ? o[3] - (o[2] - o[1] + 1) : o[3];
            auto z = split(join(x.first, y.second), k - 1);
            root = join(join(z.first, y.first), z.second);
        } else if (o[0] == 3) {
            int p = o[1], t = root;
            while (true) {
                push(t);
                int before = total[L[t]];
                if (p <= before) {
                    t = L[t];
                } else if (p > before + len[t]) {
                    p -= before + len[t];
                    t = R[t];
                } else {
                    int k = p - before - 1;
                    answers.push_back(start[t] + (turned[t] ? len[t] - 1 - k : k));
                    break;
                }
            }
        } else {
            int node = nodeOf[o[1]];
            vector<int> path = {node};
            while (path.back() != root) path.push_back(P[path.back()]);
            for (int i = (int)path.size() - 1; i >= 0; i--) push(path[i]);
            int place = total[L[node]] + 1;
            for (size_t i = 0; i + 1 < path.size(); i++) {
                int up = path[i + 1];
                if (R[up] == path[i]) place += total[L[up]] + len[up];
            }
            answers.push_back(place);
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 4>> orders(q);
    for (auto& o : orders) {
        o = {0, 0, 0, 0};
        cin >> o[0] >> o[1];
        if (o[0] <= 2) cin >> o[2];
        if (o[0] == 2) cin >> o[3];
    }
    for (int v : chainAnswers(n, orders)) cout << v << '\n';
    return 0;
}
