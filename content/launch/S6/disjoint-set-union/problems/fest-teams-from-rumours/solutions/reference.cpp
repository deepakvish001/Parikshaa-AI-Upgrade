#include <bits/stdc++.h>
using namespace std;

// returns {leader, 1 if x is in the other team than the leader}
pair<int, int> root(vector<int>& parent, vector<int>& odd, int x) {
    if (parent[x] == x) return {x, 0};
    auto [top, above] = root(parent, odd, parent[x]);
    odd[x] ^= above;
    parent[x] = top;
    return {top, odd[x]};
}

struct Result {
    vector<string> answers;
    int wrongRumours;
    long long ways;
};

// rumours[i] is {t, a, b}.
Result teamRumours(int n, const vector<array<int, 3>>& rumours) {
    vector<int> parent(n + 1), size_(n + 1, 1), odd(n + 1, 0);
    iota(parent.begin(), parent.end(), 0);
    int groups = n, bad = 0;
    vector<string> answers;
    for (auto [t, a, b] : rumours) {
        auto [ra, pa] = root(parent, odd, a);
        auto [rb, pb] = root(parent, odd, b);
        if (t == 3) {
            answers.push_back(ra != rb ? "unknown" : pa != pb ? "different" : "same");
        } else if (ra == rb) {
            if ((pa ^ pb) != t - 1) bad++;
        } else {
            int x = ra, y = rb;
            if (size_[x] < size_[y]) swap(x, y);
            parent[y] = x;
            odd[y] = pa ^ pb ^ (t - 1);
            size_[x] += size_[y];
            groups--;
        }
        root(parent, odd, b);  // viz: rumour
    }
    long long ways = 1;
    for (int i = 0; i < groups; i++) ways = ways * 2 % 1000000007;
    return {answers, bad, ways};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> rumours(q);
    for (auto& e : rumours) cin >> e[0] >> e[1] >> e[2];
    Result r = teamRumours(n, rumours);
    for (const string& s : r.answers) cout << s << '\n';
    cout << r.wrongRumours << ' ' << r.ways << '\n';
    return 0;
}
