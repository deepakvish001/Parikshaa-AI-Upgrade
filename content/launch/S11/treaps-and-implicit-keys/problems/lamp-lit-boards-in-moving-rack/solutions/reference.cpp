#include <bits/stdc++.h>
using namespace std;

const int MAXN = 100005;
int L[MAXN], R[MAXN], S[MAXN], V[MAXN], M[MAXN], From[MAXN], To[MAXN];
unsigned P[MAXN];
bool F[MAXN];

void flip(int t) {
    swap(L[t], R[t]);
    swap(From[t], To[t]);
    F[t] = !F[t];
}

void push(int t) {
    if (F[t]) {
        flip(L[t]);
        flip(R[t]);
        F[t] = false;
    }
}

int litLeft(int t, int h) {
    int seen = 0;
    while (t && M[t] > h) {
        push(t);
        int a = L[t];
        if (M[a] > h) {
            seen += From[t] - From[a];
            t = a;
        } else {
            if (V[t] > h) {
                seen++;
                h = V[t];
            }
            t = R[t];
        }
    }
    return seen;
}

int litRight(int t, int h) {
    int seen = 0;
    while (t && M[t] > h) {
        push(t);
        int b = R[t];
        if (M[b] > h) {
            seen += To[t] - To[b];
            t = b;
        } else {
            if (V[t] > h) {
                seen++;
                h = V[t];
            }
            t = L[t];
        }
    }
    return seen;
}

void pull(int t) {
    int a = L[t], b = R[t], v = V[t];
    int left = M[a], right = M[b];
    S[t] = S[a] + S[b] + 1;
    M[t] = max({left, right, v});
    From[t] = From[a] + (v > left) + litLeft(b, max(left, v));
    To[t] = To[b] + (v > right) + litRight(a, max(right, v));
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

vector<long long> litBoards(const vector<int>& a, const vector<array<long long, 4>>& ops) {
    int n = a.size();
    for (int i = 0; i < n; i++) V[i + 1] = a[i];
    int root = build(n);
    vector<long long> answers;
    for (const auto& op : ops) {
        int kind = op[0], l = op[1], r = op[2];
        int head, rest, mid, tail;
        split(root, l - 1, head, rest);
        split(rest, r - l + 1, mid, tail);
        if (kind == 2) {
            int x, y;
            split(join(head, tail), op[3], x, y);
            root = join(join(x, mid), y);
            continue;
        }
        if (kind == 1) flip(mid);
        else answers.push_back(From[mid]);  // viz: answer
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
    const int arity[] = {0, 2, 3, 2};
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        op = {0, 0, 0, 0};
        cin >> op[0];
        for (int j = 1; j <= arity[op[0]]; j++) cin >> op[j];
    }
    for (long long v : litBoards(a, ops)) cout << v << '\n';
    return 0;
}
