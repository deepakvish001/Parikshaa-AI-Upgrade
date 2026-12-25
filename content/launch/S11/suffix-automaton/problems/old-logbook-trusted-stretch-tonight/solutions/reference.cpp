#include <bits/stdc++.h>
using namespace std;

vector<int> longestTrusted(const string& s, const string& t, int k, const vector<pair<int, int>>& queries) {
    int cap = 2 * s.size() + 2, total = 1, last = 0;
    vector<array<int, 26>> nx(cap);
    for (auto& row : nx) row.fill(0);
    vector<int> link(cap, -1), len(cap, 0), cnt(cap, 0);
    for (char ch : s) {
        int c = ch - 'a', cur = total++, p = last;
        len[cur] = len[last] + 1;
        cnt[cur] = 1;
        while (p >= 0 && !nx[p][c]) { nx[p][c] = cur; p = link[p]; }
        if (p < 0) link[cur] = 0;
        else {
            int q = nx[p][c];
            if (len[q] == len[p] + 1) link[cur] = q;
            else {
                int clone = total++;
                nx[clone] = nx[q];
                link[clone] = link[q];
                len[clone] = len[p] + 1;
                cnt[clone] = 0;
                while (p >= 0 && nx[p][c] == q) { nx[p][c] = clone; p = link[p]; }
                link[q] = link[cur] = clone;
            }
        }
        last = cur;
    }
    vector<int> bucket(s.size() + 2, 0), order(total);
    for (int v = 0; v < total; v++) bucket[len[v]]++;
    for (size_t i = 1; i < bucket.size(); i++) bucket[i] += bucket[i - 1];
    for (int v = 0; v < total; v++) order[--bucket[len[v]]] = v;
    for (int i = total - 1; i > 0; i--) cnt[link[order[i]]] += cnt[order[i]];
    vector<int> good(total, 0);
    for (int i = 1; i < total; i++) {
        int v = order[i];
        good[v] = cnt[v] >= k ? v : good[link[v]];
    }
    int n = t.size(), state = 0, matched = 0;
    vector<int> best(n), start(n);
    for (int i = 0; i < n; i++) {
        int c = t[i] - 'a';
        while (state && !nx[state][c]) { state = link[state]; matched = len[state]; }
        if (nx[state][c]) { state = nx[state][c]; matched++; }
        best[i] = good[state] == state ? matched : len[good[state]];  // viz: read
        start[i] = i - best[i] + 1;
    }
    vector<vector<int>> table = {best};
    for (int half = 1; 2 * half <= n; half *= 2) {
        const vector<int>& row = table.back();
        vector<int> up(row.size() - half);
        for (size_t i = 0; i < up.size(); i++) up[i] = std::max(row[i], row[i + half]);
        table.push_back(up);
    }
    vector<int> answers;
    for (auto [l, r] : queries) {
        int a = l - 1;
        int cut = lower_bound(start.begin() + a, start.begin() + r, a) - start.begin();
        int answer = cut - a;
        if (cut < r) {
            int level = __lg(r - cut);
            answer = std::max({answer, table[level][cut], table[level][r - (1 << level)]});
        }
        answers.push_back(answer);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    int k, q;
    cin >> s >> t >> k >> q;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (int x : longestTrusted(s, t, k, queries)) cout << x << '\n';
    return 0;
}
