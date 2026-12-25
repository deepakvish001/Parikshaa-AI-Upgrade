#include <bits/stdc++.h>
using namespace std;

const int MAXN = 200005;
int L[MAXN], R[MAXN], S[MAXN], used = 0;
unsigned P[MAXN];
int W[MAXN], T[MAXN], M[MAXN];
long long C[MAXN];
mt19937 rng(20262);

int node(long long width, long long script) {
    int u = ++used;
    P[u] = rng();
    W[u] = T[u] = M[u] = width;
    C[u] = script;
    S[u] = 1;
    return u;
}

void pull(int t) {
    int a = L[t], b = R[t];
    T[t] = T[a] + T[b] + W[t];
    S[t] = S[a] + S[b] + 1;
    M[t] = max(max(M[a], M[b]), W[t]);
}

int join(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    if (P[a] < P[b]) {
        R[a] = join(R[a], b);
        pull(a);
        return a;
    }
    L[b] = join(a, L[b]);
    pull(b);
    return b;
}

void split(int t, long long k, int& a, int& b) {
    if (!t) { a = b = 0; return; }
    long long before = T[L[t]];
    if (k <= before) {
        b = t;
        split(L[t], k, a, L[t]);
    } else if (k >= before + W[t]) {
        a = t;
        split(R[t], k - before - W[t], R[t], b);
    } else {
        int u = node(W[t] - (k - before), C[t]);
        W[t] = k - before;
        b = join(u, R[t]);
        R[t] = 0;
        a = t;
    }
    pull(t);
}

int glue(int a, int b) {
    if (!a || !b) return join(a, b);
    int last = a, head = b;
    while (R[last]) last = R[last];
    while (L[head]) head = L[head];
    if (C[last] != C[head]) return join(a, b);
    long long add = W[head], total = W[last] + add;
    int gone;
    split(b, add, gone, b);
    for (int t = a; t; t = R[t]) {
        T[t] += add;
        M[t] = max(M[t], (int)total);
    }
    W[last] = total;
    return join(a, b);
}

vector<long long> scriptStretches(const vector<array<long long, 4>>& ops) {
    int root = 0;
    vector<long long> answers;
    for (const auto& op : ops) {
        int a, b, c, rest;
        if (op[0] == 1) {
            split(root, op[1], a, b);
            int u = node(op[2], op[3]);
            root = glue(glue(a, u), b);
        } else {
            split(root, op[1] - 1, a, rest);
            split(rest, op[2] - op[1] + 1, b, c);
            root = glue(a, c);
        }
        answers.push_back(M[root]);
        answers.push_back(S[root]);  // viz: answer
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    const int arity[] = {0, 3, 2};
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        op = {0, 0, 0, 0};
        cin >> op[0];
        for (int j = 1; j <= arity[op[0]]; j++) cin >> op[j];
    }
    vector<long long> res = scriptStretches(ops);
    for (size_t i = 0; i < res.size(); i += 2) cout << res[i] << ' ' << res[i + 1] << '\n';
    return 0;
}
