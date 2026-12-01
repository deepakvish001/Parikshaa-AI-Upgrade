#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // pre = (good days) - (bad days) among days 1..i+1
    // first[v] = the first index where the prefix value v appeared (-1 is the empty prefix)
    unordered_map<int, int> first;
    first.reserve(2 * n + 2);
    first[0] = -1;
    int pre = 0, best = 0;
    for (int i = 0; i < n; i++) {
        pre += (s[i] == 'G') ? 1 : -1;
        if (pre > 0) {
            best = i + 1;                                  // all of days 1..i+1 work
        } else {
            auto it = first.find(pre - 1);
            if (it != first.end()) best = max(best, i - it->second);   // start after the first prefix pre - 1
        }
        first.emplace(pre, i);   // viz: day
    }
    cout << best << "\n";
    return 0;
}
