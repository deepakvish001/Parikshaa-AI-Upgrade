#include <bits/stdc++.h>
using namespace std;

string nextTag(const string& tag, int k, const vector<string>& words) {
    vector<array<int, 10>> go(1);
    go[0].fill(0);
    vector<char> bad(1, 0);
    for (const string& word : words) {
        int u = 0;
        for (char ch : word) {
            int c = ch - 'a';
            if (!go[u][c]) {
                go[u][c] = go.size();
                go.push_back({});
                bad.push_back(0);
            }
            u = go[u][c];
        }
        bad[u] = 1;
    }
    int size = go.size(), n = tag.size();
    vector<int> fail(size, 0), order(1, 0);
    for (size_t at = 0; at < order.size(); at++) {
        int u = order[at];
        if (u) bad[u] |= bad[fail[u]];
        for (int c = 0; c < k; c++) {
            int v = go[u][c];
            if (v) {
                fail[v] = u ? go[fail[u]][c] : 0;
                order.push_back(v);
            } else if (u) {
                go[u][c] = go[fail[u]][c];
            }
        }
    }
    vector<vector<int>> back(size);
    vector<int> left(size, 0), room(size, n), best(size, 0), ready;
    for (int u = 0; u < size; u++) {
        if (bad[u]) continue;
        for (int c = 0; c < k; c++) {
            int v = go[u][c];
            if (!bad[v]) {
                left[u]++;
                back[v].push_back(u);
            }
        }
        if (!left[u]) ready.push_back(u);
    }
    for (size_t at = 0; at < ready.size(); at++) {
        int v = ready[at];
        room[v] = best[v];
        for (int u : back[v]) {
            best[u] = max(best[u], room[v] + 1);
            if (--left[u] == 0) ready.push_back(u);
        }
    }
    vector<int> seen(1, 0);
    for (char ch : tag) {
        int v = go[seen.back()][ch - 'a'];
        if (bad[v]) break;
        seen.push_back(v);  // viz: walk
    }
    for (int i = min((int)seen.size(), n) - 1; i >= 0; i--) {
        int rest = n - i - 1;
        for (int c = tag[i] - 'a' + 1; c < k; c++) {
            int u = go[seen[i]][c];
            if (!bad[u] && room[u] >= rest) {
                string out = tag.substr(0, i) + char('a' + c);  // viz: change
                while (rest) {
                    rest--;
                    for (int d = 0; d < k; d++) {
                        int v = go[u][d];
                        if (!bad[v] && room[v] >= rest) {
                            u = v;
                            out += char('a' + d);  // viz: fill
                            break;
                        }
                    }
                }
                return out;
            }
        }
    }
    return "NONE";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    string tag;
    cin >> n >> k >> m >> tag;
    vector<string> words(m);
    for (auto& word : words) cin >> word;
    cout << nextTag(tag, k, words) << '\n';
    return 0;
}
