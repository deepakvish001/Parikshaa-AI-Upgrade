#include <bits/stdc++.h>
using namespace std;

const int MAXN = 100005;
int L[MAXN], R[MAXN], S[MAXN], V[MAXN], Mn[MAXN], D[MAXN];
long long Sm[MAXN];
unsigned P[MAXN];

void pull(int t) {
    int a = L[t], b = R[t];
    S[t] = S[a] + S[b] + 1;
    Mn[t] = min({Mn[a], Mn[b], V[t]});
    Sm[t] = Sm[a] + Sm[b] + V[t];
}

void hit(int t, int d) {
    if (!t) return;
    V[t] -= d;
    Mn[t] -= d;
    Sm[t] -= (long long)d * S[t];
    D[t] += d;
}

void push(int t) {
    if (D[t]) {
        hit(L[t], D[t]);
        hit(R[t], D[t]);
        D[t] = 0;
    }
}

void split(int t, int k, int& a, int& b);
int join(int a, int b);

int prune(int t) {
    if (!t || Mn[t] > 0) return t;
    push(t);
    L[t] = prune(L[t]);
    R[t] = prune(R[t]);
    if (V[t] <= 0) return join(L[t], R[t]);
    pull(t);
    return t;
}

void cut(int root, long long l, long long r, int& head, int& mid, int& tail) {
    long long size = S[root], low = min(l - 1, size);
    int rest;
    split(root, low, head, rest);
    split(rest, min(r, size) - low, mid, tail);
}

void split(int t, int k, int& a, int& b) {
    if (!t) { a = b = 0; return; }
    push(t);
    int s = S[L[t]];
    if (k <= s) {
        b = t;
        split(L[t], k, a, L[t]);
    } else {
        a = t;
        split(R[t], k - s - 1, R[t], b);
    }
    pull(t);
}

int join(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    if (P[a] < P[b]) {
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

int build(int n) {
    mt19937 rng(20261);
    vector<int> st;
    for (int i = 1; i <= n; i++) {
        P[i] = rng();
        int last = 0;
        while (!st.empty() && P[st.back()] > P[i]) {
            last = st.back();
            st.pop_back();
            pull(last);
        }
        L[i] = last;
        if (!st.empty()) R[st.back()] = i;
        st.push_back(i);
    }
    for (int j = (int)st.size() - 1; j >= 0; j--) pull(st[j]);
    return st.empty() ? 0 : st[0];
}

vector<long long> dampDamage(const vector<int>& a, const vector<array<long long, 4>>& ops) {
    int n = a.size();
    for (int i = 0; i < n; i++) V[i + 1] = a[i];
    Mn[0] = 1000000000;
    int root = build(n);
    int used = n;
    mt19937 rng(77);
    vector<long long> answers;
    for (const auto& op : ops) {
        int kind = op[0];
        int head, mid, tail, x, y;
        if (kind == 1) {
            cut(root, op[1], op[2], head, mid, tail);
            int before = S[mid];
            hit(mid, op[3]);
            mid = prune(mid);
            answers.push_back(before - S[mid]);  // viz: answer
            root = join(join(head, mid), tail);
        } else if (kind == 2) {
            cut(root, op[1], op[2], head, mid, tail);
            int rest = join(head, tail);
            split(rest, min<long long>(op[3], S[rest]), x, y);
            root = join(join(x, mid), y);
        } else if (kind == 3) {
            used++;
            V[used] = Mn[used] = op[2];
            Sm[used] = op[2];
            S[used] = 1;
            P[used] = rng();
            split(root, min<long long>(op[1], S[root]), x, y);
            root = join(join(x, used), y);
        } else {
            cut(root, op[1], op[2], head, mid, tail);
            answers.push_back(Sm[mid]);
            root = join(join(head, mid), tail);
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    int q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    const int arity[] = {0, 3, 3, 2, 2};
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        op = {0, 0, 0, 0};
        cin >> op[0];
        for (int j = 1; j <= arity[op[0]]; j++) cin >> op[j];
    }
    for (long long v : dampDamage(a, ops)) cout << v << '\n';
    return 0;
}
