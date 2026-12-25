#include <bits/stdc++.h>
using namespace std;

// to, w, b are for transformers 1..n. Return {lines, stop} for every test (ss[t], es[t]).
vector<pair<long long, int>> runPulses(int n, const vector<int>& to, const vector<int>& w, const vector<int>& b,
                                       const vector<int>& ss, const vector<long long>& es) {
    vector<int> waiting(n + 1, 0), order;
    for (int i = 1; i <= n; i++) waiting[to[i]]++;
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order.push_back(i);
    for (size_t head = 0; head < order.size(); head++) {
        int up = to[order[head]];
        if (--waiting[up] == 0) order.push_back(up);
    }
    vector<int> loopLen(n + 1, 0), reach(n + 1, 0);
    vector<long long> loopCost(n + 1, 0);
    for (int s = 1; s <= n; s++) {
        if (!waiting[s] || loopLen[s]) continue;
        vector<int> ring{s};
        long long cost = w[s];
        for (int x = to[s]; x != s; x = to[x]) {
            ring.push_back(x);
            cost += w[x];
        }
        for (int x : ring) cost -= b[x];
        cost = max(cost, 1LL);
        for (int x : ring) {
            loopLen[x] = reach[x] = ring.size();
            loopCost[x] = cost;
        }
    }
    for (int i = (int)order.size() - 1; i >= 0; i--) {
        int v = order[i], up = to[v];
        reach[v] = reach[up] + 1;
        loopLen[v] = loopLen[up];
        loopCost[v] = loopCost[up];
    }
    const int L = 15;
    vector<vector<int>> nxt(L, to), total(L, vector<int>(n + 1, 0)), peak = total, spend = total;
    for (int i = 1; i <= n; i++) {
        total[0][i] = peak[0][i] = w[i] - b[i];
        spend[0][i] = w[i];
    }
    for (int j = 1; j < L; j++)
        for (int i = 1; i <= n; i++) {
            int p = nxt[j - 1][i];
            nxt[j][i] = nxt[j - 1][p];
            total[j][i] = total[j - 1][i] + total[j - 1][p];
            peak[j][i] = max(peak[j - 1][i], total[j - 1][i] + peak[j - 1][p]);
            spend[j][i] = spend[j - 1][i] + spend[j - 1][p];
        }
    vector<pair<long long, int>> answer;
    for (size_t t = 0; t < ss.size(); t++) {
        int s = ss[t], x = s;
        long long e = es[t], used = 0, steps = 0;
        for (int j = L - 1; j >= 0; j--) {
            if (steps + (1 << j) <= reach[s] && used + peak[j][x] <= e) {
                used += total[j][x];
                steps += 1 << j;  // viz: jump
                x = nxt[j][x];
            }
        }
        if (steps == reach[s]) {
            long long left = e - used;
            long long laps = left / loopCost[s];  // viz: laps
            left -= laps * loopCost[s];
            steps += laps * loopLen[s];
            for (int j = L - 1; j >= 0; j--) {
                if (spend[j][x] <= left) {
                    left -= spend[j][x];
                    steps += 1 << j;  // viz: walk
                    x = nxt[j][x];
                }
            }
        }
        answer.push_back({steps, x});
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> to(n + 1, 0), w(n + 1, 0), b(n + 1, 0), ss(q);
    vector<long long> es(q);
    for (int i = 1; i <= n; i++) cin >> to[i];
    for (int i = 1; i <= n; i++) cin >> w[i];
    for (int i = 1; i <= n; i++) cin >> b[i];
    for (int t = 0; t < q; t++) cin >> ss[t] >> es[t];
    for (auto& r : runPulses(n, to, w, b, ss, es)) cout << r.first << ' ' << r.second << '\n';
    return 0;
}
