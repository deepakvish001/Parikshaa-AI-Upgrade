#include <bits/stdc++.h>
using namespace std;

static int nx[200005][26], lk[200005], ln[200005], cnt_[200005], ep[100005], up[17][200005], states = 1;

void build(const string &s) {
    lk[0] = -1;
    int last = 0, e = 0;
    for (char ch : s) {
        int c = ch - 'a', cur = states++, p = last;
        ln[cur] = ln[last] + 1;
        cnt_[cur] = 1;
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

vector<int> duelScores(const string &s, const vector<pair<int, int>> &rounds) {
    int n = s.size();
    build(s);
    vector<int> bucket(n + 1, 0), order(states), top(states, 0);
    for (int v = 0; v < states; v++) bucket[ln[v]]++;
    for (int i = 1; i <= n; i++) bucket[i] += bucket[i - 1];
    for (int v = 0; v < states; v++) order[--bucket[ln[v]]] = v;
    for (int i = states - 1; i > 0; i--) cnt_[lk[order[i]]] += cnt_[order[i]];
    for (int i = states - 1; i > 0; i--) {
        int v = order[i], u = lk[v];
        int got = (ln[v] - ln[u]) % 2 ? cnt_[v] - top[v] : top[v];
        top[u] = std::max(top[u], got);
    }
    for (int v = 1; v < states; v++) up[0][v] = lk[v];
    for (int k = 1; k < 17; k++)
        for (int v = 0; v < states; v++) up[k][v] = up[k - 1][up[k - 1][v]];
    vector<int> out;
    for (auto &rd : rounds) {
        int size = rd.second - rd.first + 1, v = ep[rd.second];
        for (int k = 16; k >= 0; k--)
            if (ln[up[k][v]] >= size) v = up[k][v];
        int odd = (ln[v] - size) % 2;
        out.push_back(odd ? cnt_[v] - top[v] : top[v]); // viz: round
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int q;
    cin >> s >> q;
    vector<pair<int, int>> rounds(q);
    for (auto &rd : rounds) cin >> rd.first >> rd.second;
    for (int v : duelScores(s, rounds)) printf("%d\n", v);
}
