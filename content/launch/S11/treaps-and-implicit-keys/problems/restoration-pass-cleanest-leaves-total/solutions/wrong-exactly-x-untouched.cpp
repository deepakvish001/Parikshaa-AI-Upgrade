#include <bits/stdc++.h>
using namespace std;

const int MAXN = 100005;
int L[MAXN], R[MAXN], S[MAXN], V[MAXN], D[MAXN];
long long Sm[MAXN];
unsigned P[MAXN];

void pull(int t) {
    int a = L[t], b = R[t];
    S[t] = S[a] + S[b] + 1;
    Sm[t] = Sm[a] + Sm[b] + V[t];
}

void hit(int t, int d) {
    if (!t) return;
    V[t] -= d;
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

int join(int a, int b);

void cutBelow(int t, int x, int& a, int& b) {
    if (!t) { a = b = 0; return; }
    push(t);
    if (V[t] < x) {
        a = t;
        cutBelow(R[t], x, R[t], b);
    } else {
        b = t;
        cutBelow(L[t], x, a, L[t]);
    }
    pull(t);
}

void gather(int t, vector<int>& out) {
    if (!t) return;
    push(t);
    gather(L[t], out);
    out.push_back(t);
    gather(R[t], out);
}

int put(int root, int u) {
    L[u] = R[u] = 0;
    pull(u);
    int a, b;
    cutBelow(root, V[u], a, b);
    return join(join(a, u), b);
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

vector<long long> restoreLeaves(const vector<int>& a, const vector<array<long long, 4>>& ops) {
    int n = a.size();
    vector<int> sorted_(a);
    sort(sorted_.begin(), sorted_.end());
    for (int i = 0; i < n; i++) V[i + 1] = sorted_[i];
    int root = build(n);
    int used = n;
    mt19937 rng(77);
    vector<long long> answers;
    for (const auto& op : ops) {
        int kind = op[0], x = op[1];
        if (kind == 1) {
            int low, rest, b1, b2;
            cutBelow(root, x + 1, low, rest);
            cutBelow(rest, 2 * x, b1, b2);
            hit(b1, x);
            hit(b2, x);
            vector<int> moved;
            gather(b1, moved);
            for (int u : moved) low = put(low, u);
            root = join(low, b2);
        } else if (kind == 2) {
            used++;
            V[used] = x;
            P[used] = rng();
            root = put(root, used);
        } else {
            int t = root;
            long long total = 0;
            while (x) {
                push(t);
                int left = L[t];
                if (x <= S[left]) {
                    t = left;
                } else {
                    total += Sm[left] + V[t];
                    x -= S[left] + 1;
                    t = R[t];
                }
            }
            answers.push_back(total);  // viz: answer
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
    const int arity[] = {0, 1, 1, 1};
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        op = {0, 0, 0, 0};
        cin >> op[0];
        for (int j = 1; j <= arity[op[0]]; j++) cin >> op[j];
    }
    for (long long v : restoreLeaves(a, ops)) cout << v << '\n';
    return 0;
}
