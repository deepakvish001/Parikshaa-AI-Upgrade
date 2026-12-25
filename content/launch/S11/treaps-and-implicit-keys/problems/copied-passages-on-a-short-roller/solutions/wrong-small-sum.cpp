#include <bits/stdc++.h>
using namespace std;

const int MAXN = 6000000;
int L[MAXN], R[MAXN], used = 0;
long long S[MAXN];
int Sm[MAXN];
char V[MAXN];
mt19937_64 rng(20263);

int node(int left, int right, int value) {
    int u = ++used;
    L[u] = left;
    R[u] = right;
    V[u] = value;
    S[u] = S[left] + S[right] + 1;
    Sm[u] = Sm[left] + Sm[right] + value;
    return u;
}

void split(int t, long long k, int& a, int& b) {
    if (k <= 0) { a = 0; b = t; return; }
    if (k >= S[t]) { a = t; b = 0; return; }
    int x, y;
    if (k <= S[L[t]]) {
        split(L[t], k, x, y);
        a = x;
        b = node(y, R[t], V[t]);
    } else {
        split(R[t], k - S[L[t]] - 1, x, y);
        a = node(L[t], x, V[t]);
        b = y;
    }
}

int join(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    if ((long long)(rng() % (S[a] + S[b])) < S[a]) return node(L[a], join(R[a], b), V[a]);
    return node(join(a, L[b]), R[b], V[b]);
}

int build(const vector<int>& values, int low, int high) {
    if (low >= high) return 0;
    int mid = (low + high) / 2;
    int left = build(values, low, mid);
    int right = build(values, mid + 1, high);
    return node(left, right, values[mid]);
}

long long total(int t, long long l, long long r) {
    if (!t || r < 1 || l > S[t]) return 0;
    if (l <= 1 && r >= S[t]) return Sm[t];
    long long here = S[L[t]] + 1;
    long long own = (l <= here && here <= r) ? V[t] : 0;
    return total(L[t], l, r) + own + total(R[t], l - here, r - here);
}

vector<long long> wrappedScroll(const vector<int>& a, long long cap, const vector<array<long long, 4>>& ops) {
    int root = build(a, 0, a.size());
    vector<long long> answers;
    for (const auto& op : ops) {
        long long l = op[1], r = op[2];
        if (op[0] == 1) {
            int before, after, head, piece, spare;
            split(root, op[3], before, after);
            split(root, r, head, spare);
            split(head, l - 1, spare, piece);
            root = join(join(before, piece), after);
            if (S[root] > cap) split(root, S[root] - cap, spare, root);
        } else {
            answers.push_back(total(root, l, r));  // viz: answer
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    int q;
    long long cap;
    cin >> n >> q >> cap;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    const int arity[] = {0, 3, 2};
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        op = {0, 0, 0, 0};
        cin >> op[0];
        for (int j = 1; j <= arity[op[0]]; j++) cin >> op[j];
    }
    for (long long v : wrappedScroll(a, cap, ops)) cout << v << '\n';
    return 0;
}
