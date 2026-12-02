#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x1(n), y1(n), x2(n), y2(n);
    for (int i = 0; i < n; i++) cin >> x1[i] >> y1[i] >> x2[i] >> y2[i];
    // SLOW: compares every pair of segments, as they are and turned round: n * (n - 1) / 2 checks,
    // about 5 * 10^9 when n = 10^5.
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            bool same = x1[i] == x1[j] && y1[i] == y1[j] && x2[i] == x2[j] && y2[i] == y2[j];
            bool turned = x1[i] == x2[j] && y1[i] == y2[j] && x2[i] == x1[j] && y2[i] == y1[j];
            if (same || turned) pairs++;
        }
    }
    cout << pairs << "\n";
    return 0;
}
