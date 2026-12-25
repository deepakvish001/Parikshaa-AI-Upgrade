#include <bits/stdc++.h>
using namespace std;

static int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}
// pairs holds {a, b}, places counted from 1. Return the smallest word.
string smallestShelf(const string& s, const vector<pair<int, int>>& pairs) {
    int n = s.size();
    vector<int> parent(n);
    iota(parent.begin(), parent.end(), 0);
    for (auto& p : pairs) {
        parent[root(parent, p.first - 1)] = root(parent, p.second - 1);  // viz: join
    }
    vector<array<int, 26>> have(n);
    for (auto& h : have) h.fill(0);
    for (int i = 0; i < n; i++) have[root(parent, i)][s[i] - 'a']++;
    string word = s;
    vector<int> next_letter(n, 0);
    for (int i = 0; i < n; i++) {
        int r = root(parent, i);
        while (have[r][next_letter[r]] == 0) next_letter[r]++;
        word[i] = 'a' + next_letter[r];  // viz: put
        have[r][next_letter[r]]--;
    }
    return word;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int m;
    cin >> s >> m;
    vector<pair<int, int>> pairs(m);
    for (auto& p : pairs) cin >> p.first >> p.second;
    cout << smallestShelf(s, pairs) << '\n';
    return 0;
}
