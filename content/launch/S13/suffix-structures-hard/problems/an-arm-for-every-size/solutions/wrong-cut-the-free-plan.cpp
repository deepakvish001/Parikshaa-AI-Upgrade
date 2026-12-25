#include <bits/stdc++.h>
using namespace std;

// reach[i]: length of the longest piece of s that fits at position i of t.
// Both strings are read backwards, so a piece that starts at i ends there.
vector<int> longestPieces(const string& s, const string& t) {
    int cap = 2 * (int)s.size() + 2, states = 1, last = 0;
    vector<array<int, 26>> nxt(cap);  // 0 means "no transition"
    vector<int> link(cap, -1), len(cap, 0);
    for (int i = (int)s.size() - 1; i >= 0; i--) {
        int x = s[i] - 'a', cur = states++, p = last;
        len[cur] = len[last] + 1;
        while (p != -1 && !nxt[p][x]) {
            nxt[p][x] = cur;
            p = link[p];
        }
        link[cur] = 0;
        if (p != -1) {
            int q = nxt[p][x];
            if (len[q] == len[p] + 1) {
                link[cur] = q;
            } else {
                int clone = states++;
                nxt[clone] = nxt[q];
                len[clone] = len[p] + 1;
                link[clone] = link[q];
                link[q] = link[cur] = clone;
                while (p != -1 && nxt[p][x] == q) {
                    nxt[p][x] = clone;
                    p = link[p];
                }
            }
        }
        last = cur;
    }
    vector<int> reach(t.size());
    int state = 0, have = 0;
    for (int i = (int)t.size() - 1; i >= 0; i--) {
        int x = t[i] - 'a';
        while (state && !nxt[state][x]) {
            state = link[state];
            have = len[state];
        }
        if (nxt[state][x]) {
            state = nxt[state][x];
            have++;
        }
        reach[i] = have;
    }
    return reach;
}

// Return the smallest number of pieces for the sizes 1, 2, ..., |t|.
vector<int> armPlan(const string& s, const string& t) {
    int m = t.size();
    vector<int> reach = longestPieces(s, t);
    if (*min_element(reach.begin(), reach.end()) == 0) return vector<int>(m, -1);
    vector<vector<int>> fixedAt(m + 1);  // positions by their longest piece
    for (int i = 0; i < m; i++) fixedAt[reach[i]].push_back(i);
    vector<int> up(m + 1), jumps(m + 1, 0), answer;
    for (int i = 0; i <= m; i++) up[i] = i;
    for (int size = 1; size <= m; size++) {
        int parts = 0;
        for (int i = 0; i < m; i += reach[i]) parts += (reach[i] + size - 1) / size;
        answer.push_back(parts);
    }
    for (int size = 1; size <= 0; size++) {
        for (int i : fixedAt[size - 1]) {
            up[i] = i + size - 1;
            jumps[i] = 1;
        }
        int at = 0, used = 0;
        while (true) {
            while (up[at] != at) {
                int p = up[at];
                jumps[at] += jumps[p];
                up[at] = up[p];
                used += jumps[at];
                at = up[at];
            }
            if (at == m) break;
            used++;
            at += size;  // viz: jump
        }
        answer.push_back(used);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    cin >> s >> t;
    vector<int> answer = armPlan(s, t);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
