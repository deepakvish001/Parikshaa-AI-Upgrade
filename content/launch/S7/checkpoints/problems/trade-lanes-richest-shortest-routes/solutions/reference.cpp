#include <bits/stdc++.h>
using namespace std;

struct Lane { int u, v; long long gold; };

// Returns false when there is no voyage.
bool bestVoyages(int n, const vector<Lane>& lanes, long long& total, int& legs, long long& count) {
    vector<vector<pair<int, long long>>> out(n + 1);
    vector<int> waiting(n + 1, 0), fewest(n + 1, 0), ready;
    for (auto& l : lanes) {
        out[l.u].push_back({l.v, l.gold});
        waiting[l.v]++;
    }
    vector<long long> best(n + 1, 0), ways(n + 1, 0);
    ways[1] = 1;
    vector<char> seen(n + 1, 0);
    seen[1] = 1;
    for (int p = 1; p <= n; p++)
        if (!waiting[p]) ready.push_back(p);
    while (!ready.empty()) {
        int at = ready.back();
        ready.pop_back();
        for (auto& e : out[at]) {
            int v = e.first;
            if (seen[at]) {
                long long coins = best[at] + e.second;
                int used = fewest[at] + 1;
                if (!seen[v] || coins > best[v] || (coins == best[v] && used < fewest[v])) {
                    seen[v] = 1;
                    best[v] = coins;
                    fewest[v] = used;
                    ways[v] = ways[at];
                } else if (coins == best[v] && used == fewest[v]) {
                    ways[v] = (ways[v] + ways[at]) % 1000000007;
                }
            }
            if (--waiting[v] == 0) ready.push_back(v);  // viz: lane
        }
    }
    total = best[n];
    legs = fewest[n];
    count = ways[n];
    return seen[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Lane> lanes(m);
    for (auto& l : lanes) cin >> l.u >> l.v >> l.gold;
    long long total, count;
    int legs;
    if (bestVoyages(n, lanes, total, legs, count)) cout << total << ' ' << legs << ' ' << count << '\n';
    else cout << "NO\n";
    return 0;
}
