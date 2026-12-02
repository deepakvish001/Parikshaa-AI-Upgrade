#include <bits/stdc++.h>
using namespace std;

string solveOne(int n, const vector<int>& d, const string& s) {
    // TODO: d[i] is the difficulty of letter 'A' + i, s[i] is '1' if solved. Return the upsolve
    // list as letters separated by spaces, or "none".
    return "";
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
