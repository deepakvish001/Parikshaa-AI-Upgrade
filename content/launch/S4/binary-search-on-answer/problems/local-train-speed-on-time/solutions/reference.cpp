#include <bits/stdc++.h>
using namespace std;

int n;
long long h;
vector<long long> d;

// Hundredths of an hour from the start to the last station at speed s.
// It stops early once the time passes h: then the exact value no longer matters.
long long trip(long long s) {
    long long hours = 0;
    for (int i = 0; i + 1 < n; i++) {
        hours += (d[i] + s - 1) / s;   // the leg ends, then wait for the next whole hour
        if (100 * hours > h) return h + 1;
    }
    return 100 * hours + (100 * d[n - 1] + s - 1) / s;   // the last leg: no wait after it
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string hs;
    cin >> n >> hs;
    size_t dot = hs.find('.');
    h = stoll(hs.substr(0, dot)) * 100 + stoll(hs.substr(dot + 1));   // H in hundredths
    d.assign(n, 0);
    long long mx = 0;
    for (int i = 0; i < n; i++) {
        cin >> d[i];
        mx = max(mx, d[i]);
    }
    long long lo = 1, hi = 100 * mx, ans = -1;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long t = trip(mid);
        if (t <= h) {
            ans = mid;   // viz: yes
            hi = mid - 1;
        } else {
            lo = mid + 1;   // viz: no
        }
    }
    cout << ans << '\n';
    return 0;
}
