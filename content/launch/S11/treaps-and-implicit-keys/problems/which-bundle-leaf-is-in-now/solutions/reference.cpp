#include <bits/stdc++.h>
using namespace std;

const int MAXN = 100005;
int L[MAXN], R[MAXN], S[MAXN], U[MAXN];
unsigned P[MAXN];
bool F[MAXN];

void pull(int t) {
    int a = L[t], b = R[t];
    S[t] = S[a] + S[b] + 1;
    U[a] = t;
    U[b] = t;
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

int locate(int x, int& root) {
    static int path[MAXN];
    int len = 0;
    for (int t = x; t; t = U[t]) path[len++] = t;
    root = path[len - 1];
    while (len) push(path[--len]);  // from the root down
    int place = S[L[x]] + 1;
    for (int t = x; U[t]; t = U[t])
        if (R[U[t]] == t) place += S[L[U[t]]] + 1;
    return place;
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

vector<long long> bundlePlaces(int n, const vector<array<long long, 4>>& ops) {
    build(n);
    vector<long long> answers;
    for (const auto& op : ops) {
        int kind = op[0], x = op[1];
        int root, other;
        int place = locate(x, root);
        if (kind == 1) {
            if (place > 1) {
                int top, under;
                split(root, place - 1, top, under);
                U[top] = U[under] = 0;
            }
        } else if (kind == 2) {
            locate(op[2], other);
            if (other != root) {
                if (op[3]) flip(root);
                U[join(other, root)] = 0;
            }
        } else if (kind == 3) {
            answers.push_back(place);  // viz: answer
        } else {
            int second = locate(op[2], other);
            answers.push_back(other == root ? abs(place - second) - 1 : -1);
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
    const int arity[] = {0, 1, 3, 1, 2};
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        op = {0, 0, 0, 0};
        cin >> op[0];
        for (int j = 1; j <= arity[op[0]]; j++) cin >> op[j];
    }
    for (long long v : bundlePlaces(n, ops)) cout << v << '\n';
    return 0;
}
