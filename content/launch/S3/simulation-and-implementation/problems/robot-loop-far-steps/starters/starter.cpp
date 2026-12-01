#include <bits/stdc++.h>
using namespace std;

// The contest template: fast I/O, all output in 1 string printed once.
// k reaches 10^18 and the dock is up to 10^12 away: keep positions and times in long long.
string out;

void solve(int m, const string& s, const vector<long long>& ks, long long tx, long long ty) {
    // TODO: for every k append "x y\n" (the cell after k steps), then the first time on (tx, ty) or -1
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    string s;
    cin >> m >> q >> s;
    vector<long long> ks(q);
    for (auto& k : ks) cin >> k;
    long long tx, ty;
    cin >> tx >> ty;
    solve(m, s, ks, tx, ty);
    cout << out;
    return 0;
}
