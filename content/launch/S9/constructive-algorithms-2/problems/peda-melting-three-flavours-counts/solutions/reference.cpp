#include <bits/stdc++.h>
using namespace std;

// Put the letters in out; return false when impossible.
bool meltPlan(long long a, long long b, long long c, long long x, long long y, long long z, string& out) {
    long long have[3] = {a, b, c}, want[3] = {x, y, z}, gap[3];
    for (int i = 0; i < 3; i++) gap[i] = have[i] - want[i];
    if ((gap[0] - gap[1]) % 3 != 0 || (gap[0] - gap[2]) % 3 != 0) return false;
    long long m = max({gap[0], gap[1], gap[2]});
    if (m == 0) return true;
    if ((a > 0) + (b > 0) + (c > 0) < 2) return false;
    long long times[3];
    for (int i = 0; i < 3; i++) times[i] = (m - gap[i]) / 3;
    for (long long step = 0; step < m; step++) {
        int best = 0;
        while (!(times[best] && have[(best + 1) % 3] && have[(best + 2) % 3])) best++;
        times[best]--;
        for (int i = 0; i < 3; i++) have[i]--;
        have[best] += 3;
        out += "KPC"[best];  // viz: melt
    }
    return true;
}

int main() {
    long long a, b, c, x, y, z;
    cin >> a >> b >> c >> x >> y >> z;
    string out;
    if (!meltPlan(a, b, c, x, y, z, out)) {
        cout << -1 << '\n';
        return 0;
    }
    cout << out.size() << '\n';
    if (!out.empty()) cout << out << '\n';
    return 0;
}
