#include <bits/stdc++.h>
using namespace std;

// Bug: drops the "pre > 0, take all of days 1..i+1" case and only looks up the first prefix
// pre - 1. When pre >= 2 that finds a later start than day 1, so a long good run is cut short.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    unordered_map<int, int> first;
    first[0] = -1;
    int pre = 0, best = 0;
    for (int i = 0; i < n; i++) {
        pre += (s[i] == 'G') ? 1 : -1;
        auto it = first.find(pre - 1);
        if (it != first.end()) best = max(best, i - it->second);
        first.emplace(pre, i);
    }
    cout << best << "\n";
    return 0;
}
