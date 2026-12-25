#include <bits/stdc++.h>
using namespace std;

const int MAXN = 100005;
int L[MAXN], R[MAXN], S[MAXN], V[MAXN];
unsigned P[MAXN];
long long A[MAXN];
bool F[MAXN];

void pull(int t) {
    int a = L[t], b = R[t], s = S[a];
    long long m = V[t] - A[b];
    A[t] = A[a] + (s % 2 ? -m : m);
    S[t] = s + S[b] + 1;
}

void flip(int t) {
    swap(L[t], R[t]);
    F[t] = !F[t];
    if (S[t] % 2 == 0) A[t] = -A[t];
}

void push(int t) {
    if (F[t]) {
        flip(L[t]);
        flip(R[t]);
        F[t] = false;
    }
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

vector<long long> alternatingReadings(const vector<int>& a, const vector<array<long long, 4>>& ops) {
    int n = a.size();
    for (int i = 0; i < n; i++) V[i + 1] = a[i];
    int root = build(n);
    vector<long long> answers;
    for (const auto& op : ops) {
        int kind = op[0], l = op[1], r = op[2];
        int head, rest, mid, tail;
        split(root, l - 1, head, rest);
        split(rest, r - l + 1, mid, tail);
        if (kind == 1) {
            int x, y;
            split(join(head, tail), op[3], x, y);
            root = join(join(x, mid), y);
            continue;
        }
        if (kind == 2) flip(mid);
        else answers.push_back(A[mid]);  // viz: answer
        root = join(join(head, mid), tail);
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
    const int arity[] = {0, 3, 2, 2};
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        op = {0, 0, 0, 0};
        cin >> op[0];
        for (int j = 1; j <= arity[op[0]]; j++) cin >> op[j];
    }
    for (long long v : alternatingReadings(a, ops)) cout << v << '\n';
    return 0;
}
