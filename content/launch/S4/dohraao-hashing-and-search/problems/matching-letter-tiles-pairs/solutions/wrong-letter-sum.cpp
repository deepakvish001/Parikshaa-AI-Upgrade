#include <bits/stdc++.h>
using namespace std;

// Mistake: uses (number of tiles, sum of the letter codes) as the signature.
// Different tiles can have the same sum: "b" + "b" and "a" + "c" both give 2 tiles with sum 196.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    string t;
    cin >> t;
    auto key = [](const string& w) {
        long long s = 0;
        for (char ch : w) s += ch;
        return make_pair((long long)w.size(), s);
    };
    vector<string> teamA(n), teamB(m);
    for (auto& a : teamA) cin >> a;
    for (auto& b : teamB) cin >> b;
    pair<long long, long long> tk = key(t);
    map<pair<long long, long long>, long long> group;
    for (const string& b : teamB) group[key(b)]++;
    long long ans = 0;
    for (const string& a : teamA) {
        pair<long long, long long> ak = key(a);
        auto it = group.find({tk.first - ak.first, tk.second - ak.second});
        if (it != group.end()) ans += it->second;
    }
    cout << ans << "\n";
    return 0;
}
