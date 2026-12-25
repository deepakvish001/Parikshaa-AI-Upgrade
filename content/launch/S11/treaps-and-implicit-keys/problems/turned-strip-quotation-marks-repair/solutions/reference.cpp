#include <bits/stdc++.h>
using namespace std;

const int MAXN = 100005;
int L[MAXN], R[MAXN], S[MAXN], V[MAXN], Sum[MAXN], Lo[MAXN], Hi[MAXN], Lo2[MAXN], Hi2[MAXN];
unsigned P[MAXN];
bool Fr[MAXN], Fi[MAXN];

void pull(int t) {
    int a = L[t], b = R[t], v = V[t];
    S[t] = S[a] + S[b] + 1;
    Sum[t] = Sum[a] + v + Sum[b];
    int x = Sum[a] + v, y = Sum[b] + v;
    Lo[t] = min(Lo[a], x + Lo[b]);
    Hi[t] = max(Hi[a], x + Hi[b]);
    Lo2[t] = min(Lo2[b], y + Lo2[a]);
    Hi2[t] = max(Hi2[b], y + Hi2[a]);
}

void apply_(int t, bool rev, bool inv) {
    if (!t) return;
    if (rev) {
        swap(L[t], R[t]);
        swap(Lo[t], Lo2[t]);
        swap(Hi[t], Hi2[t]);
        Fr[t] = !Fr[t];
    }
    if (inv) {
        V[t] = -V[t];
        Sum[t] = -Sum[t];
        swap(Lo[t], Hi[t]);
        Lo[t] = -Lo[t];
        Hi[t] = -Hi[t];
        swap(Lo2[t], Hi2[t]);
        Lo2[t] = -Lo2[t];
        Hi2[t] = -Hi2[t];
        Fi[t] = !Fi[t];
    }
}

void push(int t) {
    if (Fr[t] || Fi[t]) {
        apply_(L[t], Fr[t], Fi[t]);
        apply_(R[t], Fr[t], Fi[t]);
        Fr[t] = Fi[t] = false;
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

vector<long long> pairingRepairs(const string& a, const vector<array<long long, 4>>& ops) {
    int n = a.size();
    for (int i = 0; i < n; i++) V[i + 1] = a[i] == '(' ? 1 : -1;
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
        if (kind == 1) apply_(mid, true, true);
        else if (kind == 3) apply_(mid, false, true);
        else if (S[mid] % 2) answers.push_back(-1);
        else {
            int closing = -Lo[mid], opening = Sum[mid] + closing;
            answers.push_back((closing + 1) / 2 + (opening + 1) / 2);  // viz: answer
        }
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
    string a;
    cin >> a;
    const int arity[] = {0, 2, 3, 2, 2};
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        op = {0, 0, 0, 0};
        cin >> op[0];
        for (int j = 1; j <= arity[op[0]]; j++) cin >> op[j];
    }
    for (long long v : pairingRepairs(a, ops)) cout << v << '\n';
    return 0;
}
