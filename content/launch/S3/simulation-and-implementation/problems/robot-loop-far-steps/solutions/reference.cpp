#include <bits/stdc++.h>
using namespace std;

// Checklist: step t runs letter s[(t - 1) % m]; start on (0, 0); the string repeats forever.
// State: px[i], py[i] = the cell after the first i letters, and the shift (dx, dy) of 1 full pass.
// After k steps: k / m full passes (a long long: it reaches 10^18) and k % m more letters.
// Dock: time t = j * m + i puts the robot on (px[i] + j*dx, py[i] + j*dy); try every i.
string out;

// The number of full passes j >= 0 with j * (dx, dy) == (ox, oy), or -1.
long long loopsTo(long long ox, long long oy, long long dx, long long dy) {
    if (dx == 0 && dy == 0) return (ox == 0 && oy == 0) ? 0 : -1;
    if (dx != 0) {
        if (ox % dx != 0) return -1;
        long long j = ox / dx;
        return (j >= 0 && oy == j * dy) ? j : -1;
    }
    if (ox != 0 || oy % dy != 0) return -1;
    long long j = oy / dy;
    return j >= 0 ? j : -1;
}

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
    for (int idx = 0; idx < q; idx++) {
        long long k;
        cin >> k;
        long long loops = k / m;
        int r = (int)(k % m);
        out += to_string(loops * dx + px[r]) + ' ' + to_string(loops * dy + py[r]) + '\n';   // viz: where
    }
    long long tx, ty;
    cin >> tx >> ty;
    long long best = -1;
    for (int i = 0; i < m; i++) {
        long long j = loopsTo(tx - px[i], ty - py[i], dx, dy);
        long long t = j >= 0 ? j * m + i : -1;                                                 // viz: dock
        if (t != -1 && (best == -1 || t < best)) best = t;
    }
    out += to_string(best) + '\n';
    cout << out;
    return 0;
}
