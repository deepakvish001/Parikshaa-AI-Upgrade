#include <bits/stdc++.h>
using namespace std;

struct Machine {
    vector<array<int, 26>> go;
    vector<int> fail, depth;
    vector<long long> total;

    Machine(const vector<string>& words, const vector<long long>& values, bool reversed) {
        add(0);
        for (size_t i = 0; i < words.size(); i++) {
            string w = words[i];
            if (reversed) reverse(w.begin(), w.end());
            int node = 0;
            for (char ch : w) {
                int c = ch - 'a';
                if (!go[node][c]) {
                    int made = add(depth[node] + 1);
                    go[node][c] = made;
                }
                node = go[node][c];
            }
            total[node] += values[i];
        }
        vector<int> order = {0};
        for (size_t i = 0; i < order.size(); i++) {
            int node = order[i];
            for (int c = 0; c < 26; c++) {
                int next = go[node][c];
                if (next && depth[next] == depth[node] + 1) {
                    fail[next] = node ? go[fail[node]][c] : 0;
                    total[next] += total[fail[next]];
                    order.push_back(next);
                } else {
                    go[node][c] = node ? go[fail[node]][c] : 0;
                }
            }
        }
    }

    int add(int d) {
        go.push_back({});
        fail.push_back(0);
        depth.push_back(d);
        total.push_back(0);
        return go.size() - 1;
    }
};

pair<int, int> shortestCut(const vector<string>& words, const vector<long long>& values, long long need, const string& tape) {
    Machine front(words, values, false), back(words, values, true);
    int n = tape.size();
    vector<int> ahead(n);
    for (int i = n - 1, node = 0; i >= 0; i--) ahead[i] = node = back.go[node][tape[i] - 'a'];
    vector<vector<int>> up = {back.fail};
    for (int j = 1; j < 17; j++) {
        vector<int> row(up[0].size());
        for (size_t x = 0; x < row.size(); x++) row[x] = up[j - 1][up[j - 1][x]];
        up.push_back(row);
    }
    pair<int, int> best = {-1, -1};
    long long worth = 0;
    int left = 0, state = 0;
    for (int right = 0; right < n; right++) {
        state = front.go[state][tape[right] - 'a'];
        worth += front.total[state];  // viz: add
        while (true) {
            int size = right - left + 1;
            if (size == 0) break;
            int node = ahead[left];
            if (back.depth[node] > size) {
                for (int j = 16; j >= 0; j--) {
                    if (back.depth[up[j][node]] > size) node = up[j][node];
                }
                node = back.fail[node];
            }
            if (worth - back.total[node] < need) break;
            worth -= back.total[node];  // viz: cut
            left++;
            if (front.depth[state] > size - 1) state = front.fail[state];
        }
        int size = right - left + 1;
        if (worth >= need && (best.first < 0 || size <= best.first)) best = {size, left + 1};
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    long long need;
    cin >> m >> need;
    vector<string> words(m);
    vector<long long> values(m);
    for (int i = 0; i < m; i++) cin >> words[i] >> values[i];
    string tape;
    cin >> tape;
    auto best = shortestCut(words, values, need, tape);
    if (best.first < 0) cout << -1 << '\n';
    else cout << best.first << ' ' << best.second << '\n';
    return 0;
}
