#include <bits/stdc++.h>
using namespace std;

// player b[j] may follow a[j]. Return the k-th chain from 1 to n, or an empty vector if there is none.
vector<int> kthChain(int n, long long k, const vector<int>& a, const vector<int>& b) {
    vector<vector<int>> out(n + 1);
    for (size_t i = 0; i < a.size(); i++) out[a[i]].push_back(b[i]);
    vector<long long> ways(n + 1, 0);
    ways[n] = 1;
    for (int u = n - 1; u >= 1; u--) {
        std::sort(out[u].begin(), out[u].end());
        for (int v : out[u]) ways[u] = std::min(k, ways[u] + ways[v]);
    }
    if (ways[1] < k) return {};
    vector<int> chain = {1};
    while (chain.back() != n) {
        for (int v : out[chain.back()]) {
            if (k <= ways[v]) {  // viz: try
                chain.push_back(v);
                break;
            }
            k -= ways[v];
        }
    }
    return chain;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<int> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    vector<int> chain = kthChain(n, k, a, b);
    if (chain.empty()) cout << -1;
    for (size_t i = 0; i < chain.size(); i++) cout << (i ? " " : "") << chain[i];
    cout << '\n';
    return 0;
}
