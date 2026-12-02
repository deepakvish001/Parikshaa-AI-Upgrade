#include <bits/stdc++.h>
using namespace std;

// Mistake (misread): chooses the right problems but prints them in letter order (A, B, C, ...)
// instead of in order of difficulty.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> d(n);
        for (auto& x : d) cin >> x;
        string s;
        cin >> s;
        int hard = -1;
        for (int i = 0; i < n; i++)
            if (s[i] == '1') hard = max(hard, d[i]);
        vector<pair<int, int>> rest;
        for (int i = 0; i < n; i++)
            if (s[i] == '0') rest.push_back({d[i], i});
        sort(rest.begin(), rest.end());
        vector<int> pick;
        int above = 0;
        for (auto& [di, i] : rest) {
            if (di <= hard) pick.push_back(i);
            else if (above < 2) { pick.push_back(i); above++; }
        }
        sort(pick.begin(), pick.end());
        if (pick.empty()) { cout << "none\n"; continue; }
        for (size_t k = 0; k < pick.size(); k++) cout << (k ? " " : "") << char('A' + pick[k]);
        cout << "\n";
    }
    return 0;
}
