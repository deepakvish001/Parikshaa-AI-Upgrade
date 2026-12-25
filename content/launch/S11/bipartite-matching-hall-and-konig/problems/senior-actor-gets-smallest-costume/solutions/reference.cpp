#include <bits/stdc++.h>
using namespace std;

struct Room {
    vector<vector<int>> fits, fans;
    vector<int> mine, owner;
    vector<char> locked, seen;
    bool place(int x) {
        for (int c : fits[x]) {
            if (locked[c] || seen[c]) continue;
            seen[c] = 1;
            if (!owner[c] || place(owner[c])) {
                owner[c] = x;
                mine[x] = c;
                return true;
            }
        }
        return false;
    }
};

// pairs holds {x, c}, numbered from 1. Return n costume numbers.
vector<int> castBySeniority(int n, int m, const vector<pair<int, int>>& pairs) {
    Room r;
    r.fits.resize(n + 1);
    r.fans.resize(m + 1);
    for (auto& p : pairs) {
        r.fits[p.first].push_back(p.second);
        r.fans[p.second].push_back(p.first);
    }
    for (auto& row : r.fits) sort(row.begin(), row.end());
    r.mine.assign(n + 1, 0);
    r.owner.assign(m + 1, 0);
    r.locked.assign(m + 1, 0);
    for (int x = 1; x <= n; x++) {
        r.seen.assign(m + 1, 0);
        r.place(x);
    }
    for (int i = 1; i <= n; i++) {
        int old = r.mine[i];
        vector<char> movable(n + 1, 0);
        bool idle = false;
        if (old) {
            vector<int> todo;
            for (int c = 1; c <= m; c++)
                if (!r.owner[c]) todo.push_back(c);
            todo.push_back(old);
            for (size_t h = 0; h < todo.size(); h++) {
                int d = todo[h];
                for (int j : r.fans[d]) {
                    if (j <= i || movable[j] || r.mine[j] == d) continue;
                    movable[j] = 1;
                    if (r.mine[j]) todo.push_back(r.mine[j]);
                    else idle = true;
                }
            }
        }
        for (int c : r.fits[i]) {
            if (r.locked[c]) continue;
            if (old && c >= old) break;
            int j = r.owner[c];
            if (!old || !j || idle || movable[j]) {
                if (old) r.owner[old] = 0;
                if (j) r.mine[j] = 0;
                r.owner[c] = i;
                r.mine[i] = c;
                r.locked[c] = 1;
                if (old && j) {
                    r.seen.assign(m + 1, 0);
                    for (int f = i + 1; f <= n; f++)
                        if (!r.mine[f] && r.place(f)) break;
                }
                break;
            }
        }
        if (r.mine[i]) r.locked[r.mine[i]] = 1;
        int now = r.mine[i];  // viz: fix
        (void)now;
    }
    return vector<int>(r.mine.begin() + 1, r.mine.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> pairs(k);
    for (auto& p : pairs) cin >> p.first >> p.second;
    vector<int> answer = castBySeniority(n, m, pairs);
    int dressed = 0;
    for (int c : answer) dressed += c != 0;
    cout << dressed << '\n';
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
