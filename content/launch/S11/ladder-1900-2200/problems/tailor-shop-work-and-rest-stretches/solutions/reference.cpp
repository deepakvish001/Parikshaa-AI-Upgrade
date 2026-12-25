#include <bits/stdc++.h>
using namespace std;

long long bestEarning(int n, int a, int b, int c, int d, const vector<int>& v) {
    const long long low = -1000000000000000000LL;
    vector<long long> pre(n + 1, 0), work(n + 1, low), rest(n + 1, low);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + v[i];
    work[0] = rest[0] = 0;
    deque<pair<int, long long>> qr, qw;
    for (int i = 1; i <= n; i++) {
        int j = i - a;
        if (j >= 0 && rest[j] > low) {
            long long key = rest[j] - pre[j];
            while (!qr.empty() && qr.back().second <= key) qr.pop_back();
            qr.push_back({j, key});
        }
        while (!qr.empty() && qr.front().first < i - b) qr.pop_front();
        j = i - c;
        if (j >= 0 && work[j] > low) {
            while (!qw.empty() && qw.back().second <= work[j]) qw.pop_back();
            qw.push_back({j, work[j]});
        }
        while (!qw.empty() && qw.front().first < i - d) qw.pop_front();
        if (!qr.empty()) work[i] = qr.front().second + pre[i];
        if (!qw.empty()) rest[i] = qw.front().second;  // viz: day
    }
    return max({work[n], rest[n], -1LL});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b, c, d;
    cin >> n >> a >> b >> c >> d;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    cout << bestEarning(n, a, b, c, d, v) << '\n';
    return 0;
}
