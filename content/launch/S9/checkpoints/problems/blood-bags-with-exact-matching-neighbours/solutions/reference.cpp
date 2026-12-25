#include <bits/stdc++.h>
using namespace std;

// c[0..k-1] are the bags of groups 1..k. Return the row, or an empty vector if impossible.
vector<int> arrange(int n, int k, int m, const vector<int>& c) {
    int blocks = n - m;
    int half = (blocks + 1) / 2;
    long long most = 0;
    for (int x : c) most += x < half ? x : half;
    if (blocks < k || most < blocks) return {};
    vector<int> own(k, 1);
    int spare = blocks - k;
    for (int g = 0; g < k; g++) {
        int cap = (c[g] < half ? c[g] : half) - 1;
        int more = spare < cap ? spare : cap;
        own[g] += more;  // viz: share
        spare -= more;
    }
    vector<int> order(k);
    for (int g = 0; g < k; g++) order[g] = g;
    stable_sort(order.begin(), order.end(), [&](int x, int y) { return own[x] > own[y]; });
    vector<int> slot(blocks);
    int at = 0;
    for (int g : order) {
        for (int i = 0; i < own[g]; i++) {
            slot[at] = g;
            at += 2;
            if (at >= blocks) at = 1;
        }
    }
    vector<int> row;
    vector<char> seen(k, 0);
    for (int g : slot) {
        int len = seen[g] ? 1 : c[g] - own[g] + 1;
        seen[g] = 1;
        for (int i = 0; i < len; i++) row.push_back(g + 1);
    }
    return row;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    cin >> n >> k >> m;
    vector<int> c(k);
    for (int& x : c) cin >> x;
    vector<int> row = arrange(n, k, m, c);
    if (row.empty()) cout << -1;
    for (size_t i = 0; i < row.size(); i++) cout << (i ? " " : "") << row[i];
    cout << '\n';
    return 0;
}
