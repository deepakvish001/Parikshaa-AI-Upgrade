#include <bits/stdc++.h>
using namespace std;

// home and vehicle are lists of {p, d}. Return the earliest minute, or -1.
long long earliestClose(long long s, vector<pair<long long, long long>> home, vector<pair<long long, long long>> vehicle) {
    auto byDue = [](const pair<long long, long long>& a, const pair<long long, long long>& b) { return a.second < b.second; };
    sort(home.begin(), home.end(), byDue);
    sort(vehicle.begin(), vehicle.end(), byDue);
    int n = home.size(), m = vehicle.size();
    const long long INF = 1LL << 60;
    vector<long long> rowH(m + 1, INF), rowV(m + 1, INF);
    long long best = INF;
    for (int i = 0; i <= n; i++) {
        vector<long long> newH(m + 1, INF), newV(m + 1, INF);
        if (i > 0) {
            for (int j = 0; j <= m; j++) {
                long long t = min(rowH[j], rowV[j] + s) + home[i - 1].first;
                if (i == 1 && j == 0) t = home[0].first;
                if (t <= home[i - 1].second) newH[j] = t;
            }
        }
        for (int j = 1; j <= m; j++) {
            long long t = min(newV[j - 1], newH[j - 1] + s) + vehicle[j - 1].first;
            if (i == 0 && j == 1) t = vehicle[0].first;
            if (t <= vehicle[j - 1].second) newV[j] = t;
        }
        rowH = newH;
        rowV = newV;
        best = min(rowH[m], rowV[m]);  // viz: row
    }
    return best < INF ? best : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long s;
    cin >> n >> m >> s;
    vector<pair<long long, long long>> home(n), vehicle(m);
    for (auto& f : home) cin >> f.first >> f.second;
    for (auto& f : vehicle) cin >> f.first >> f.second;
    cout << earliestClose(s, home, vehicle) << '\n';
    return 0;
}
