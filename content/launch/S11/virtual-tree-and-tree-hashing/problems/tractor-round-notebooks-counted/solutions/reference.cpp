#include <bits/stdc++.h>
using namespace std;

long long countRecords(int n, const vector<int>& parent) {
    const long long mod = 1000000007;
    vector<long long> inverse(n + 2, 1);
    for (int i = 2; i <= n; i++) inverse[i] = (mod - mod / i) * inverse[mod % i] % mod;
    vector<vector<int>> below(n + 1);
    vector<int> name(n + 1, 0);
    map<vector<int>, int> known;
    long long ways = 1;
    for (int v = n; v >= 1; v--) {
        vector<int>& kids = below[v];
        sort(kids.begin(), kids.end());
        int run = 0;
        for (int i = 0; i < (int)kids.size(); i++) {
            run = i && kids[i] == kids[i - 1] ? run + 1 : 1;
            ways = ways * (i + 1) % mod * inverse[run] % mod;
        }
        name[v] = known.emplace(kids, known.size()).first->second;  // viz: name
        if (v > 1) below[parent[v]].push_back(name[v]);
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << countRecords(n, parent) << '\n';
    return 0;
}
