#include <bits/stdc++.h>
using namespace std;

// Return the number of beads after 1, 2, ..., n layers.
vector<long long> missingBeads(int k, const string& s) {
    int states = 1, last = 0, cap = 2 * (int)s.size() + 2;
    vector<array<int, 26>> nxt(cap);  // state 0 is the empty string, 0 means "no transition"
    vector<int> link(cap, -1), len(cap, 0), kids(cap, 0), reads(cap, 0);
    long long total = k;
    vector<long long> out;
    for (char letter : s) {
        int x = letter - 'a', cur = states++, p = last, up = 0;
        len[cur] = len[last] + 1;
        while (p != -1 && !nxt[p][x]) {
            nxt[p][x] = cur;
            reads[p]++;
            total += 1LL * kids[p] * (len[p] + 2);
            total -= p ? len[link[p]] + 2 : 1;
            p = link[p];
        }
        if (p != -1) {
            up = nxt[p][x];
            if (len[up] != len[p] + 1) {
                int q = up;
                up = states++;
                nxt[up] = nxt[q];
                reads[up] = reads[q];
                link[up] = link[q];
                len[up] = len[p] + 1;
                kids[up] = 1;
                link[q] = up;
                while (p != -1 && nxt[p][x] == q) {
                    nxt[p][x] = up;
                    p = link[p];
                }
            }
        }
        link[cur] = up;
        kids[up]++;
        total += 1LL * reads[up] * (len[up] + 2);
        last = cur;
        total = k - reads[0];
        for (int v = 1; v < states; v++) total += 1LL * (reads[link[v]] - reads[v]) * (len[link[v]] + 2);
        out.push_back(total);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    for (long long beads : missingBeads(k, s)) cout << beads << '\n';
    return 0;
}
