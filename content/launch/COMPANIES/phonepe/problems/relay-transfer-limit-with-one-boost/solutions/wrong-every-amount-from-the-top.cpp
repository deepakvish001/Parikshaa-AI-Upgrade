#include <bits/stdc++.h>
using namespace std;

// Return {amount, links}, or {-1, 0} when no route of at most k links exists.
pair<long long, int> largestTransfer(int n, int k, int b, const vector<int>& from, const vector<int>& to, const vector<int>& limit) {
    vector<vector<pair<int, int>>> out(n + 1);
    for (size_t i = 0; i < from.size(); i++) out[from[i]].push_back({to[i], limit[i]});
    auto fewest = [&](long long x) {
        vector<int> dist(2 * n + 2, -1), queue = {2};
        dist[2] = 0;
        for (size_t head = 0; head < queue.size(); head++) {
            int state = queue[head], u = state >> 1, used = state & 1;
            if (u == n) return dist[state];
            if (dist[state] >= k) continue;
            for (auto& [v, c] : out[u]) {
                int nxt;
                if (c >= x) nxt = 2 * v + used;
                else if (!used && (long long)c + b >= x) nxt = 2 * v + 1;
                else continue;
                if (dist[nxt] < 0) {
                    dist[nxt] = dist[state] + 1;
                    queue.push_back(nxt);
                }
            }
        }
        return -1;
    };
    vector<long long> c; for(int v:limit){c.push_back(v);c.push_back((long long)v+b);}
    sort(c.rbegin(),c.rend()); c.erase(unique(c.begin(),c.end()),c.end());
    for(long long x:c){int f=fewest(x); if(f>=0) return {x,f};}
    return {-1,0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, b;
    cin >> n >> m >> k >> b;
    vector<int> from(m), to(m), limit(m);
    for (int i = 0; i < m; i++) cin >> from[i] >> to[i] >> limit[i];
    auto [amount, links] = largestTransfer(n, k, b, from, to, limit);
    if (amount < 0) cout << -1 << '\n';
    else cout << amount << ' ' << links << '\n';
    return 0;
}
