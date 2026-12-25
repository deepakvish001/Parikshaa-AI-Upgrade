#include <bits/stdc++.h>
using namespace std;

static int nx[200005][26], lk[200005], ln[200005], ep[100005], states = 1;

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

int skp[100005];
int findFree(int x) {
    while (skp[x] != x) { skp[x] = skp[skp[x]]; x = skp[x]; }
    return x;
}

vector<int> shortestClips(const string &s) {
    int n = s.size();
    build(s);
    vector<char> child(states, 0);
    for (int v = 1; v < states; v++) child[lk[v]] = 1;
    vector<int> start(n + 1, 0), best(n + 2, n);
    vector<vector<int>> byLen(n + 1);
    for (int e = 1; e <= n; e++) {
        int v = ep[e];
        if (!child[v]) {
            int m = ln[lk[v]] + 1;
            start[e] = e - m + 1; // viz: unique
            byLen[m].push_back(e);
        }
    }
    for (int i = 0; i <= n + 1; i++) skp[i] = i;
    for (int m = 1; m <= n; m++)
        for (int e : byLen[m])
            for (int i = findFree(e - m + 1); i <= e; i = findFree(i + 1)) {
                best[i] = m;
                skp[i] = i + 1;
            }
    const int far = 1000000000;
    vector<int> firstEnd(n + 2, far);
    for (int e = 1; e <= n; e++)
        if (start[e]) firstEnd[start[e]] = std::min(firstEnd[start[e]], e);
    int after = far;
    for (int i = n; i >= 1; i--) {
        best[i] = std::min(best[i], after - i + 1);
        after = std::min(after, firstEnd[i]);
    }
    int before = -far;
    for (int i = 1; i <= n; i++) {
        best[i] = std::min(best[i], i - before + 1);
        if (start[i]) before = std::max(before, start[i]);
    }
    return vector<int>(best.begin() + 1, best.begin() + n + 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    for (int x : shortestClips(s)) printf("%d ", x);
    printf("\n");
}
