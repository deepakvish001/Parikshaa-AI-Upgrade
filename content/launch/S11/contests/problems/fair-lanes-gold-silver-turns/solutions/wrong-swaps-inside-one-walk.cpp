#include <bits/stdc++.h>
using namespace std;

static int findLeader(vector<int>& leader, int x) {
    while (leader[x] != x) {
        leader[x] = leader[leader[x]];
        x = leader[x];
    }
    return x;
}
// Return the lane numbers in walking order, or an empty vector if there is no procession.
vector<int> processionRoute(int n, const vector<int>& u, const vector<int>& v, const vector<char>& colour) {
    int m = u.size();
    vector<vector<int>> gold(n + 1), silver(n + 1);
    for (int i = 0; i < m; i++) {
        auto& side = colour[i] == 'G' ? gold : silver;
        side[u[i]].push_back(2 * i);
        side[v[i]].push_back(2 * i + 1);
    }
    vector<int> leader(m), mate(2 * m), order;
    iota(leader.begin(), leader.end(), 0);
    for (int s = 1; s <= n; s++) {
        if (gold[s].size() != silver[s].size()) return {};
        for (size_t i = 0; i < gold[s].size(); i++) {
            int a = findLeader(leader, gold[s][i] >> 1);
            leader[a] = findLeader(leader, silver[s][i] >> 1);  // viz: tie
        }
    }
    int walks = 0;
    for (int i = 0; i < m; i++)
        if (findLeader(leader, i) == i) walks++;
    for (int s = 1; s <= n; s++) {
        for (size_t i = 1; i < gold[s].size(); i++) {
            int a = findLeader(leader, gold[s][0] >> 1), b = findLeader(leader, gold[s][i] >> 1);
            if (true) {
                if (a != b) leader[a] = b;
                swap(silver[s][0], silver[s][i]);
                walks--;  // viz: swap
            }
        }
    }
    if (walks != 1) return {};
    for (int s = 1; s <= n; s++)
        for (size_t i = 0; i < gold[s].size(); i++) {
            mate[gold[s][i]] = silver[s][i];
            mate[silver[s][i]] = gold[s][i];
        }
    int end = 0;
    do {
        order.push_back((end >> 1) + 1);  // viz: step
        end = mate[end ^ 1];
    } while (end != 0);
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m);
    vector<char> colour(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> colour[i];
    vector<int> order = processionRoute(n, u, v, colour);
    if (order.empty()) cout << -1;
    for (size_t i = 0; i < order.size(); i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
