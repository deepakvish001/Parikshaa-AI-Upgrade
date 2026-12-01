#include <bits/stdc++.h>
using namespace std;

// Wrong on purpose: the number of full passes is kept in an int. k reaches 10^18, so k / m can
// pass 2147483647 and is cut down to 32 bits.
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
        int loops = k / m;
        int r = k % m;
        out += to_string(loops * dx + px[r]) + ' ' + to_string(loops * dy + py[r]) + '\n';
    }
    long long tx, ty;
    cin >> tx >> ty;
    long long best = -1;
    for (int i = 0; i < m; i++) {
        long long ox = tx - px[i], oy = ty - py[i], j;
        if (dx == 0 && dy == 0) j = (ox == 0 && oy == 0) ? 0 : -1;
        else if (dx != 0) j = (ox % dx == 0 && ox / dx >= 0 && oy == ox / dx * dy) ? ox / dx : -1;
        else j = (ox == 0 && oy % dy == 0 && oy / dy >= 0) ? oy / dy : -1;
        if (j >= 0 && (best == -1 || j * m + i < best)) best = j * m + i;
    }
    out += to_string(best) + '\n';
    cout << out;
    return 0;
}
