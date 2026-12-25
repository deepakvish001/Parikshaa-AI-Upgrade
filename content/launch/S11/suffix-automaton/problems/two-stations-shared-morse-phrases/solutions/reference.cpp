#include <bits/stdc++.h>
using namespace std;

static int nx[200005][26], lk[200005], ln[200005], mk[200005], states = 1;

int splitState(int p, int q, int c) {
    int cl = states++;
    memcpy(nx[cl], nx[q], sizeof nx[q]);
    ln[cl] = ln[p] + 1;
    lk[cl] = lk[q];
    mk[cl] = mk[q];
    while (p >= 0 && nx[p][c] == q) { nx[p][c] = cl; p = lk[p]; }
    lk[q] = cl;
    return cl;
}

int extendFrom(int last, int c) {
    int q = nx[last][c];
    if (q) return ln[q] == ln[last] + 1 ? q : splitState(last, q, c);
    int cur = states++, p = last;
    ln[cur] = ln[last] + 1;
    while (p >= 0 && !nx[p][c]) { nx[p][c] = cur; p = lk[p]; }
    if (p >= 0) {
        q = nx[p][c];
        lk[cur] = ln[q] == ln[p] + 1 ? q : splitState(p, q, c);
    }
    return cur;
}

vector<long long> sharedCounts(const vector<pair<int, char>> &events) {
    lk[0] = -1;
    int last[2] = {0, 0};
    long long total = 0;
    vector<long long> out;
    for (auto &ev : events) {
        int side = ev.first - 1;
        int v = last[side] = extendFrom(last[side], ev.second - 'a');
        int bit = 1 << side;
        while (v > 0 && !(mk[v] & bit)) {
            mk[v] |= bit;
            if (mk[v] == 3) {
                total += ln[v] - ln[lk[v]]; // viz: both
            }
            v = lk[v];
        }
        out.push_back(total);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<int, char>> events(q);
    for (auto &ev : events) cin >> ev.first >> ev.second;
    for (long long v : sharedCounts(events)) printf("%lld\n", v);
}
