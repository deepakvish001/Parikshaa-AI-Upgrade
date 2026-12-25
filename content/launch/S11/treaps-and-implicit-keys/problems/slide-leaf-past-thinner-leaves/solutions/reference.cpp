#include <bits/stdc++.h>
using namespace std;

const int MAXN = 100005;
int L[MAXN], R[MAXN], S[MAXN], V[MAXN], M[MAXN];
unsigned P[MAXN];
bool F[MAXN];

void pull(int t) {
    int a = L[t], b = R[t];
    S[t] = S[a] + S[b] + 1;
    M[t] = max({M[a], M[b], V[t]});
}

void flip(int t) {
    swap(L[t], R[t]);
    F[t] = !F[t];
}

void push(int t) {
    if (F[t]) {
        flip(L[t]);
        flip(R[t]);
        F[t] = false;
    }
}

int thinner(int t, int h) {
    int skipped = 0;
    while (t) {
        push(t);  // on the way down
        if (M[L[t]] >= h) {
            t = L[t];
        } else if (V[t] >= h) {
            return skipped + S[L[t]];
        } else {
            skipped += S[L[t]] + 1;
            t = R[t];
        }
    }
    return skipped;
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

vector<long long> slideLeaves(const vector<int>& a, const vector<array<long long, 4>>& ops) {
    int n = a.size();
    for (int i = 0; i < n; i++) V[i + 1] = a[i];
    int root = build(n);
    int used = n;
    mt19937 rng(77);
    vector<long long> answers;
    for (const auto& op : ops) {
        int kind = op[0];
        int head, rest, mid, tail;
        if (kind == 1) {
            split(root, op[1] - 1, head, rest);
            split(rest, 1, mid, tail);
            int k = thinner(tail, V[mid]);
            int passed, far;
            split(tail, k, passed, far);
            root = join(join(head, passed), join(mid, far));
            answers.push_back(op[1] + k);  // viz: answer
        } else if (kind == 2) {
            split(root, op[1] - 1, head, rest);
            split(rest, op[2] - op[1] + 1, mid, tail);
            flip(mid);
            root = join(join(head, mid), tail);
        } else if (kind == 3) {
            used++;
            V[used] = M[used] = op[2];
            S[used] = 1;
            P[used] = rng();
            split(root, op[1], head, tail);
            root = join(join(head, used), tail);
        } else {
            split(root, op[1] - 1, head, rest);
            split(rest, 1, mid, tail);
            answers.push_back(V[mid]);
            root = join(head, join(mid, tail));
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
    const int arity[] = {0, 1, 2, 2, 1};
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        op = {0, 0, 0, 0};
        cin >> op[0];
        for (int j = 1; j <= arity[op[0]]; j++) cin >> op[j];
    }
    for (long long v : slideLeaves(a, ops)) cout << v << '\n';
    return 0;
}
