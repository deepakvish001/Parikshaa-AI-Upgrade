#include <bits/stdc++.h>
using namespace std;

static int rootOf(vector<int>& parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}
// switches: pairs {l, r}. Return the number of sets modulo 10^9 + 7.
long long countChoices(const string& target, const vector<pair<int, int>>& switches) {
    int n = target.size();
    vector<int> odd(n + 1), parent(n + 1);
    for (int i = 0; i <= n; i++) {
        int left = i ? target[i - 1] - '0' : 0;
        int right = i < n ? target[i] - '0' : 0;
        odd[i] = left ^ right;
        parent[i] = i;
    }
    int groups = n + 1;
    for (auto [l, r] : switches) {
        int a = rootOf(parent, l - 1), b = rootOf(parent, r);
        if (a != b) {  // viz: switch
            parent[a] = b;
            odd[b] ^= odd[a];
            groups--;
        }
    }
    for (int x = 0; x <= n; x++)
        if (parent[x] == x && odd[x]) return 0;
    long long ways = 1;
    for (int i = (int)switches.size() - (n + 1 - groups); i > 0; i--) ways = ways * 2 % 1000000007;
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string target;
    cin >> n >> m >> target;
    vector<pair<int, int>> switches(m);
    for (auto& s : switches) cin >> s.first >> s.second;
    cout << countChoices(target, switches) << '\n';
    return 0;
}
