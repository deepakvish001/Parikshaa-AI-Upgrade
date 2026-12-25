#include <bits/stdc++.h>
using namespace std;

// Fill presses with (p, c), p 1-based. Return false when it cannot be done.
bool pressPlan(int n, int k, const string& s, vector<pair<int, char>>& presses) {
    int run = 0, start = -1;
    for (int i = 0; i < n; i++) {
        run = (i > 0 && s[i] == s[i - 1]) ? run + 1 : 1;
        if (run >= k && i == k - 1) {
            start = i - k + 1;
            break;
        }
    }
    if (start < 0) return false;
    for (int i = 0; i < start; i++) presses.push_back({i + 1, s[i]});  // viz: before
    for (int end = n - 1; end >= start + k; end--) presses.push_back({end - k + 2, s[end]});  // viz: after
    presses.push_back({start + 1, s[start]});  // viz: last
    return true;
}

int main() {
    int n, k;
    string s;
    cin >> n >> k >> s;
    vector<pair<int, char>> presses;
    if (!pressPlan(n, k, s, presses)) {
        cout << -1 << '\n';
        return 0;
    }
    cout << presses.size() << '\n';
    for (auto& press : presses) cout << press.first << ' ' << press.second << '\n';
    return 0;
}
