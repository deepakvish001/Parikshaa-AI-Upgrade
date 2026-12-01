#include <bits/stdc++.h>
using namespace std;

// Wrong on purpose: the dock check forgets that the number of full passes j must be at least 0.
// A dock "behind" the robot's drift gives a negative j, and that time is taken as the answer.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    string s;
    cin >> m >> q >> s;
    vector<long long> px(m + 1, 0), py(m + 1, 0);
    for (int i = 0; i < m; i++) {
        px[i + 1] = px[i] + (s[i] == 'R') - (s[i] == 'L');
        py[i + 1] = py[i] + (s[i] == 'U') - (s[i] == 'D');
    }
    long long dx = px[m], dy = py[m];
    string out;
    for (int idx = 0; idx < q; idx++) {
        long long k;
        cin >> k;
        long long loops = k / m;
        int r = (int)(k % m);
        out += to_string(loops * dx + px[r]) + ' ' + to_string(loops * dy + py[r]) + '\n';
    }
    long long tx, ty;
    cin >> tx >> ty;
    long long best = -1;
    bool found = false;
    for (int i = 0; i < m; i++) {
        long long ox = tx - px[i], oy = ty - py[i], j;
        bool ok;
        if (dx == 0 && dy == 0) { ok = (ox == 0 && oy == 0); j = 0; }
        else if (dx != 0) { ok = (ox % dx == 0 && oy == ox / dx * dy); j = ox / dx; }
        else { ok = (ox == 0 && oy % dy == 0); j = oy / dy; }
        if (ok && (!found || j * m + i < best)) { best = j * m + i; found = true; }
    }
    out += to_string(best) + '\n';
    cout << out;
    return 0;
}
