#include <bits/stdc++.h>
using namespace std;

// k NEW lists, numbered 0..k-1. Each value x joins list x % k, in input order.
vector<vector<long long>> groupByRemainder(const vector<long long>& v, int k) {
    vector<vector<long long>> groups(k);
    for (int i = 0; i < (int)v.size(); i++) {
        long long x = v[i];
        int r = x % k;
        groups[r].push_back(x);  // viz: add
    }
    return groups;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> v;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        v.push_back(x);
    }
    vector<vector<long long>> groups = groupByRemainder(v, k);
    string out;
    for (int r = 0; r < k; r++) {
        out += to_string(r) + ":";
        if (groups[r].empty()) out += " -";
        for (long long x : groups[r]) out += " " + to_string(x);
        out += '\n';
    }
    cout << out;
    return 0;
}
