#include <bits/stdc++.h>
using namespace std;

// cnt[ch] = how many tiles of letter 'a' + ch a string has
array<int, 26> countTiles(const string& w) {
    array<int, 26> cnt{};
    for (char ch : w) cnt[ch - 'a']++;
    return cnt;
}

// The signature lists each letter that occurs, in a..z order, with its count: "a1l1m1".
string signatureOf(const array<int, 26>& cnt) {
    string s;
    for (int ch = 0; ch < 26; ch++)
        if (cnt[ch] > 0) {
            s += char('a' + ch);
            s += to_string(cnt[ch]);
        }
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    string t;
    cin >> t;
    vector<string> teamA(n), teamB(m);
    for (auto& a : teamA) cin >> a;
    for (auto& b : teamB) cin >> b;
    array<int, 26> tcount = countTiles(t);
    // group[sig] = how many B children hold tiles with signature sig
    unordered_map<string, long long> group;
    for (const string& b : teamB) {
        string sig = signatureOf(countTiles(b));
        group[sig]++;   // viz: team-b
    }
    long long ans = 0;
    for (const string& a : teamA) {
        array<int, 26> acount = countTiles(a), need{};
        bool ok = true;
        for (int ch = 0; ch < 26; ch++) {
            need[ch] = tcount[ch] - acount[ch];
            if (need[ch] < 0) ok = false;   // a tile that the prize word does not have
        }
        long long found = 0;
        if (ok) {
            auto it = group.find(signatureOf(need));
            if (it != group.end()) found = it->second;
        }
        ans += found;   // viz: team-a
    }
    cout << ans << "\n";
    return 0;
}
