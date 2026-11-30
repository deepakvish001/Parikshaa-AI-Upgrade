#include <bits/stdc++.h>
using namespace std;

// Bug: compares the win ratios as doubles. 2 different ratios such as 476244493 / 983604450
// and 478319535 / 987890107 become the same double, the comparator falls through to the games
// rule, and the team with more games but the lower true ratio is put first.
struct Team {
    string name;
    long long w, g;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Team> teams(n);
    for (auto& t : teams) cin >> t.name >> t.w >> t.g;
    sort(teams.begin(), teams.end(), [](const Team& a, const Team& b) {
        double ra = (double)a.w / a.g, rb = (double)b.w / b.g;
        if (ra != rb) return ra > rb;
        if (a.g != b.g) return a.g > b.g;
        return a.name < b.name;
    });
    string out;
    for (const Team& t : teams) out += t.name + '\n';
    cout << out;
    return 0;
}
