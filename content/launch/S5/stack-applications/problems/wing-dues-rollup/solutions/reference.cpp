#include <bits/stdc++.h>
using namespace std;

// Postorder with our own stack of frames. A frame is (person v, k): v has already
// handled her first k juniors. tot[v] starts as v's own dues and collects the totals
// of her juniors as they report. Totals reach 4 * 10^10: long long.
vector<pair<int, long long>> reportOrder(int n, const vector<vector<int>>& kids,
                                         const vector<long long>& dues, const vector<int>& par) {
    vector<long long> tot(dues);
    vector<pair<int, long long>> out;
    out.reserve(n);
    vector<int> sv = {1}, sk = {0};
    while (!sv.empty()) {
        int v = sv.back(), k = sk.back();
        if (k < (int)kids[v].size()) {
            sk.back() = k + 1;
            int c = kids[v][k];
            sv.push_back(c);
            sk.push_back(0);  // viz: down
        } else {
            sv.pop_back();
            sk.pop_back();
            out.push_back({v, tot[v]});  // viz: report
            if (v != 1) tot[par[v]] += tot[v];
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> par(n + 1, 0);
    vector<vector<int>> kids(n + 1);
    for (int i = 2; i <= n; i++) {
        cin >> par[i];
        kids[par[i]].push_back(i);
    }
    vector<long long> dues(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> dues[i];
    string out;
    for (auto& [v, t] : reportOrder(n, kids, dues, par)) {
        out += to_string(v);
        out += ' ';
        out += to_string(t);
        out += '\n';
    }
    cout << out;
    return 0;
}
