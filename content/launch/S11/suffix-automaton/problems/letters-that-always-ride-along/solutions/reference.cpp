#include <bits/stdc++.h>
using namespace std;

static int nx[200005][26], lk[200005], ln[200005], ep[100005], up[17][200005], states = 1;

void build(const string &s) {
    lk[0] = -1;
    int last = 0, e = 0;
    for (char ch : s) {
        int c = ch - 'a', cur = states++, p = last;
        ln[cur] = ln[last] + 1;
        while (p >= 0 && !nx[p][c]) { nx[p][c] = cur; p = lk[p]; }
        if (p >= 0) {
            int q = nx[p][c];
            if (ln[p] + 1 == ln[q]) lk[cur] = q;
            else {
                int cl = states++;
                memcpy(nx[cl], nx[q], sizeof nx[q]);
                ln[cl] = ln[p] + 1;
                lk[cl] = lk[q];
                while (p >= 0 && nx[p][c] == q) { nx[p][c] = cl; p = lk[p]; }
                lk[q] = lk[cur] = cl;
            }
        }
        last = cur;
        ep[++e] = cur;
    }
}

vector<pair<int, int>> forcedAround(const string &s, const vector<pair<int, int>> &queries) {
    int n = s.size();
    build(s);
    vector<int> cnt(n + 1, 0), order(states);
    for (int v = 0; v < states; v++) cnt[ln[v]]++;
    for (int i = 1; i <= n; i++) cnt[i] += cnt[i - 1];
    for (int v = 0; v < states; v++) order[--cnt[ln[v]]] = v;
    vector<char> atEnd(states, 0);
    for (int v = ep[n]; v > 0; v = lk[v]) atEnd[v] = 1;
    vector<int> right(states, 0);
    for (int i = states - 1; i >= 0; i--) {
        int v = order[i], degree = 0, w = 0;
        for (int c = 0; c < 26; c++)
            if (nx[v][c]) { degree++; w = nx[v][c]; }
        if (!atEnd[v] && degree == 1) right[v] = right[w] + 1;
    }
    for (int v = 1; v < states; v++) up[0][v] = lk[v];
    for (int k = 1; k < 17; k++)
        for (int v = 0; v < states; v++) up[k][v] = up[k - 1][up[k - 1][v]];
    vector<pair<int, int>> out;
    for (auto &qr : queries) {
        int size = qr.second - qr.first + 1, v = ep[qr.second];
        for (int k = 16; k >= 0; k--)
            if (ln[up[k][v]] >= size) v = up[k][v];
        out.push_back({ln[v] - size, right[v]}); // viz: answer
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int q;
    cin >> s >> q;
    vector<pair<int, int>> queries(q);
    for (auto &qr : queries) cin >> qr.first >> qr.second;
    for (auto &a : forcedAround(s, queries)) printf("%d %d\n", a.first, a.second);
}
