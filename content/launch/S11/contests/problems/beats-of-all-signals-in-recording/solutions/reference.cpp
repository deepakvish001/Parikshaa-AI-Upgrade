#include <bits/stdc++.h>
using namespace std;

long long totalBeat(const string& s) {
    int n = s.size();
    vector<array<int, 26>> step(2 * n + 2);
    vector<int> link(2 * n + 2, 0), len(2 * n + 2, 0), first(2 * n + 2, -1), beat(2 * n + 2, 0);
    step[0].fill(0);
    link[0] = -1;
    int last = 0, used = 1;
    for (int place = 0; place < n; place++) {
        int c = s[place] - 'a';
        int cur = used++;
        step[cur].fill(0);
        len[cur] = len[last] + 1;
        first[cur] = place;
        int p = last;
        while (p >= 0 && !step[p][c]) {
            step[p][c] = cur;
            p = link[p];
        }
        if (p >= 0) {
            int q = step[p][c];
            if (len[q] == len[p] + 1) {
                link[cur] = q;
            } else {
                int clone = used++;
                step[clone] = step[q];
                link[clone] = link[q];
                len[clone] = len[p] + 1;
                while (p >= 0 && step[p][c] == q) {
                    step[p][c] = clone;
                    p = link[p];
                }
                link[q] = link[cur] = clone;
            }
        }
        last = cur;
    }
    vector<int> head(n + 1, -1), nxt(used, -1);
    for (int v = 1; v < used; v++) {
        nxt[v] = head[len[v]];
        head[len[v]] = v;
    }
    long long total = 0;
    for (int size = n; size > 0; size--) {
        for (int v = head[size]; v >= 0; v = nxt[v]) {
            int up = link[v];
            total += (long long)beat[v] * (len[v] - len[up]);  // viz: state
            if (up) {
                if (first[up] < 0) {
                    first[up] = first[v];
                    beat[up] = beat[v];
                } else {
                    beat[up] = __gcd(__gcd(beat[up], beat[v]), abs(first[up] - first[v]));
                }
            }
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << totalBeat(s) << '\n';
    return 0;
}
