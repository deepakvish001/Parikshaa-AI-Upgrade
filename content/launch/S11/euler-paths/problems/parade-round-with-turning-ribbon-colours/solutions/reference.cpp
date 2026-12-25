#include <bits/stdc++.h>
using namespace std;

// Lane i + 1 joins a[i] and b[i] with colour[i]. Return the lane numbers of a round, or an empty vector.
vector<int> alternatingRound(int n, const vector<int>& a, const vector<int>& b, const vector<char>& colour) {
    int m = a.size();
    vector<vector<int>> red(n + 1), blue(n + 1);
    for (int i = 0; i < m; i++) {
        auto& side = colour[i] == 'R' ? red : blue;
        side[a[i]].push_back(2 * i);
        side[b[i]].push_back(2 * i + 1);
    }
    vector<int> mate(2 * m), root(m);
    for (int i = 0; i < m; i++) root[i] = i;
    auto find = [&](int x) {
        while (root[x] != x) x = root[x] = root[root[x]];
        return x;
    };
    for (int v = 1; v <= n; v++) {
        if (red[v].size() != blue[v].size()) return {};
        for (int k = 0; k < (int)red[v].size(); k++) {
            int r = red[v][k], s = blue[v][k];
            mate[r] = s;
            mate[s] = r;
            int x = find(r >> 1);
            root[x] = find(s >> 1);
        }
    }
    for (int v = 1; v <= n; v++)
        for (int k = 1; k < (int)red[v].size(); k++) {
            int first = red[v][0], r = red[v][k];
            int x = find(r >> 1), y = find(first >> 1);
            if (x != y) {
                int partner = mate[first], other = mate[r];
                mate[first] = other;
                mate[other] = first;
                mate[r] = partner;
                mate[partner] = r;
                root[x] = y;
            }
        }
    for (int i = 0; i < m; i++)
        if (find(i) != find(0)) return {};
    vector<int> order;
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
    vector<int> a(m), b(m);
    vector<char> colour(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i] >> colour[i];
    vector<int> order = alternatingRound(n, a, b, colour);
    if (order.empty()) {
        cout << "NO\n";
    } else {
        cout << "YES\n";
        for (int i = 0; i < m; i++) cout << order[i] << (i + 1 < m ? ' ' : '\n');
    }
    return 0;
}
