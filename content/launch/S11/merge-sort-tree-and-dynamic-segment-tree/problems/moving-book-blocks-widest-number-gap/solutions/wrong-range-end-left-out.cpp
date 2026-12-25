#include <bits/stdc++.h>
using namespace std;

const int ROOM = 1 << 22;
int L[ROOM], R[ROOM], low_[ROOM], high_[ROOM], gp[ROOM], used;

void pull(int v) {
    int x = L[v], y = R[v];
    if (x && y) {
        low_[v] = low_[x];
        high_[v] = high_[y];
        gp[v] = max({gp[x], gp[y], low_[y] - high_[x]});
    } else {
        int c = x ? x : y;
        low_[v] = low_[c];
        high_[v] = high_[c];
        gp[v] = gp[c];
    }
}

void addBook(int& v, int lo, int hi, int number) {
    if (!v) v = ++used;
    if (lo == hi) {
        low_[v] = high_[v] = number;
        return;
    }
    int mid = lo + (hi - lo) / 2;
    if (number <= mid) addBook(L[v], lo, mid, number);
    else addBook(R[v], mid + 1, hi, number);
    pull(v);
}

// Leaves the books outside a..b in v and returns the tree of the books inside.
int cutOut(int& v, int lo, int hi, int a, int b) {
    if (!v || b < lo || hi < a) return 0;
    if (a <= lo && hi <= b) {
        int whole = v;
        v = 0;
        return whole;  // viz: cut
    }
    int mid = lo + (hi - lo) / 2;
    int w = ++used;
    L[w] = cutOut(L[v], lo, mid, a, b);
    R[w] = cutOut(R[v], mid + 1, hi, a, b);
    if (L[v] || R[v]) pull(v);
    else v = 0;
    if (!L[w] && !R[w]) return 0;
    pull(w);
    return w;
}

int mergeTrees(int v, int w) {
    if (!v || !w) return v ? v : w;
    L[v] = mergeTrees(L[v], L[w]);
    R[v] = mergeTrees(R[v], R[w]);
    pull(v);
    return v;
}

// books[i] is {room, number}; moves[j] is {u, v, a, b}. Return {gap of u, gap of v} for every move.
vector<pair<int, int>> widestGaps(int s, const vector<pair<int, int>>& books, const vector<array<int, 4>>& moves) {
    used = 0;
    vector<int> root(s + 1, 0);
    for (auto& [room, number] : books) addBook(root[room], 1, 1000000000, number);
    vector<pair<int, int>> out;
    for (auto& [u, v, a, b] : moves) {
        int piece = cutOut(root[u], 1, 1000000000, a, b - 1);
        root[v] = mergeTrees(root[v], piece);
        out.push_back({gp[root[u]], gp[root[v]]});  // viz: say
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s, q;
    cin >> n >> s >> q;
    vector<pair<int, int>> books(n);
    for (auto& [room, number] : books) cin >> room >> number;
    vector<array<int, 4>> moves(q);
    for (auto& m : moves) cin >> m[0] >> m[1] >> m[2] >> m[3];
    for (auto& [x, y] : widestGaps(s, books, moves)) cout << x << ' ' << y << '\n';
    return 0;
}
