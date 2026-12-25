#include <bits/stdc++.h>
using namespace std;

static int common2(int a, int b) {
    while (b) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}
// s: the recording; ks: the rhythms. Return one count for each.
vector<long long> rhythmCounts(const string& s, const vector<int>& ks) {
    int n = s.size(), cap = 2 * n + 2, size = 1, last = 0;
    vector<array<int, 26>> nxt(cap);
    for (auto& row : nxt) row.fill(0);
    vector<int> link(cap, -1), length(cap, 0), place(cap, -1), common(cap, 0), times(cap, 0);
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a', cur = size++, p = last;
        length[cur] = length[last] + 1;
        link[cur] = 0;
        place[cur] = i;
        times[cur] = 1;
        while (p >= 0 && !nxt[p][c]) {
            nxt[p][c] = cur;
            p = link[p];
        }
        if (p >= 0) {
            int x = nxt[p][c];
            if (length[x] == length[p] + 1) {
                link[cur] = x;
            } else {
                int y = size++;
                length[y] = length[p] + 1;
                nxt[y] = nxt[x];
                link[y] = link[x];
                while (p >= 0 && nxt[p][c] == x) {
                    nxt[p][c] = y;
                    p = link[p];
                }
                link[x] = link[cur] = y;
            }
        }
        last = cur;
    }
    vector<int> start(n + 2, 0), order(size);
    for (int v = 0; v < size; v++) start[length[v]]++;
    for (int i = 1; i <= n; i++) start[i] += start[i - 1];
    for (int v = 0; v < size; v++) order[--start[length[v]]] = v;
    vector<long long> total(n + 1, 0), memo(n + 1, -1), out;
    for (int at = size - 1; at > 0; at--) {
        int v = order[at], up = link[v];
        if (times[v] > 1) total[common[v]] += length[v] - length[up];  // viz: state
        if (up) {
            if (place[up] < 0) {
                place[up] = place[v];
                common[up] = common[v];
            } else {
                common[up] = common[up] ? common[up] : (common[v] ? common[v] : abs(place[up] - place[v]));
            }
            times[up] += times[v];
        }
    }
    for (int k : ks) {
        if (k > n) {
            out.push_back(0);
            continue;
        }
        if (memo[k] < 0) {
            memo[k] = 0;
            for (int m = k; m <= n; m += k) memo[k] += total[m];
        }
        out.push_back(memo[k]);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int q;
    cin >> s >> q;
    vector<int> ks(q);
    for (int& k : ks) cin >> k;
    for (long long x : rhythmCounts(s, ks)) cout << x << '\n';
    return 0;
}
