#include <bits/stdc++.h>
using namespace std;

static int up_table[17][50001];
static int tail_len[50001], loop_id[50001], ring_pos[50001], entry_at[50001], ring_size[50002];

static int jump_by(int x, long long k) {
    if (k > tail_len[x]) k = tail_len[x] + (k - tail_len[x]) % ring_size[loop_id[x]];
    for (int level = 0; k; level++, k >>= 1)
        if (k & 1) x = up_table[level][x];
    return x;
}
// nxt[i] is the tower after i (nxt[0] is unused).
vector<long long> meetingMinutes(int n, const vector<int>& nxt, const vector<array<int, 3>>& queries) {
    for (int i = 1; i <= n; i++) up_table[0][i] = nxt[i];
    for (int l = 1; l < 17; l++)
        for (int i = 1; i <= n; i++) up_table[l][i] = up_table[l - 1][up_table[l - 1][i]];
    vector<int> state(n + 1, 0), path;
    int loops = 0;
    for (int start = 1; start <= n; start++) {
        path.clear();
        int x = start;
        while (!state[x]) {
            state[x] = 1;
            path.push_back(x);
            x = nxt[x];
        }
        if (state[x] == 1) {
            int from = std::find(path.begin(), path.end(), x) - path.begin();
            loops++;
            for (int i = from; i < (int)path.size(); i++) {
                int v = path[i];
                loop_id[v] = loops;
                ring_pos[v] = i - from;
                entry_at[v] = v;
                tail_len[v] = 0;
                state[v] = 2;
            }
            ring_size[loops] = path.size() - from;
            path.resize(from);
        }
        for (int i = (int)path.size() - 1; i >= 0; i--) {
            int v = path[i], y = nxt[v];
            tail_len[v] = tail_len[y] + 1;
            loop_id[v] = loop_id[y];
            entry_at[v] = entry_at[y];
            state[v] = 2;
        }
    }
    vector<long long> answers;
    for (auto [a, b, w] : queries) {
        long long first = -1;
        if (loop_id[a] == loop_id[b]) {
            if (tail_len[b]) {
                if (tail_len[a] >= tail_len[b] && jump_by(a, tail_len[a] - tail_len[b]) == b) first = tail_len[a] - tail_len[b];
            } else {
                int len = ring_size[loop_id[a]];
                first = tail_len[a] + (ring_pos[b] - ring_pos[entry_at[a]] + len) % len;
            }
        }
        if (first < 0 || first > w) {
            first = -1;
            int x = jump_by(a, std::min(w, n)), y = b;
            if (loop_id[x] == loop_id[y] && jump_by(x, n) == jump_by(y, n)) {
                long long t = w;
                if (x != y) {
                    for (int l = 15; l >= 0; l--)
                        if (up_table[l][x] != up_table[l][y]) {
                            x = up_table[l][x];
                            y = up_table[l][y];
                            t += 1 << l;
                        }
                    t++;
                }
                first = t;
            }
        }
        answers.push_back(first);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> nxt(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    vector<array<int, 3>> queries(q);
    for (auto& e : queries) cin >> e[0] >> e[1] >> e[2];
    for (long long x : meetingMinutes(n, nxt, queries)) cout << x << '\n';
    return 0;
}
