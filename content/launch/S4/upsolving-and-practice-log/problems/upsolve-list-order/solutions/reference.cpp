#include <bits/stdc++.h>
using namespace std;

string solveOne(int n, const vector<int>& d, const string& s) {
    // hard = the largest difficulty among the solved problems; -1 when nothing was solved.
    int hard = -1;
    for (int i = 0; i < n; i++) {
        if (s[i] == '1' && d[i] > hard) {
            hard = d[i];  // viz: hard
        }
    }
    // The unsolved problems in (difficulty, letter) order; i is the letter's position.
    vector<pair<int, int>> rest;
    for (int i = 0; i < n; i++)
        if (s[i] == '0') rest.push_back({d[i], i});
    sort(rest.begin(), rest.end());
    string pick;
    int above = 0;
    for (auto& [di, i] : rest) {
        if (di <= hard) {  // not harder than something you solved: you should have had it
            pick += string(pick.empty() ? "" : " ") + char('A' + i);  // viz: missed
        } else if (above < 2) {  // the next 2 above your best
            pick += string(pick.empty() ? "" : " ") + char('A' + i);
            above++;  // viz: next
        }
    }
    return pick.empty() ? "none" : pick;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> d(n);
        for (auto& x : d) cin >> x;
        string s;
        cin >> s;
        out += solveOne(n, d, s) + "\n";
    }
    cout << out;
    return 0;
}
