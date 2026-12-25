#include <bits/stdc++.h>
using namespace std;

// s: the garland, lim: 26 limits, cost: one cost per flower. Return the smallest total cost.
long long trimCost(const string& s, const vector<int>& lim, const vector<long long>& cost) {
    long long total = 0;
    vector<int> rest;
    for (int i = 0; i < (int)s.size(); i++) {
        if (lim[s[i] - 'a'] == 0) {
            total += cost[i];  // viz: cut
        } else {
            rest.push_back(i);  // viz: keep
        }
    }
    int m = rest.size(), start = 0;
    while (start < m) {
        int end = start;
        while (end < m && s[rest[end]] == s[rest[start]]) end++;
        int extra = end - start - lim[s[rest[start]] - 'a'];
        if (extra > 0) {
            vector<long long> block;
            for (int k = start; k < end; k++) block.push_back(cost[rest[k]]);
            sort(block.begin(), block.end());
            for (int k = 0; k < extra; k++) total += block[k];
        }
        start = end;  // viz: block
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    vector<int> lim(26);
    for (int& x : lim) cin >> x;
    vector<long long> cost(s.size());
    for (auto& x : cost) cin >> x;
    cout << trimCost(s, lim, cost) << '\n';
    return 0;
}
