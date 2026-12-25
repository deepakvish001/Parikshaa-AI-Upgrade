#include <bits/stdc++.h>
using namespace std;

// Return the ranks around the circle, starting with 1, or {} if impossible.
vector<int> arrangeStand(int n, long long s) {
    if (s % 2 || s < 2LL * n - 2 || s > 2LL * (n / 2) * ((n + 1) / 2)) return {};
    long long half = s / 2;
    long long t = 1;
    while (t + 1 <= n / 2 && n - 1 + t * t <= half) t++;
    long long extra = half + t * (t + 1) / 2 - n;
    vector<int> peaks;
    for (int v = t + 1; v < 2 * t; v++) {
        peaks.push_back(v);
        extra -= v;
    }
    long long room = n - 2 * t;
    for (int i = (int)peaks.size() - 1; i >= 0; i--) {
        long long step = std::min(room, extra);
        peaks[i] += step;  // viz: peak
        extra -= step;
    }
    vector<char> chosen(n + 1, 0);
    for (int p : peaks) chosen[p] = 1;
    vector<int> order = {1};
    for (int v = t + 1; v < n; v++)
        if (!chosen[v]) order.push_back(v);  // viz: rest
    order.push_back(n);
    for (int i = 0; i < (int)peaks.size(); i++) {
        order.push_back(i + 2);
        order.push_back(peaks[i]);
    }
    return order;
}

int main() {
    int n;
    long long s;
    cin >> n >> s;
    vector<int> order = arrangeStand(n, s);
    if (order.empty()) cout << -1;
    for (int v : order) cout << v << ' ';
    cout << '\n';
    return 0;
}
