#include <bits/stdc++.h>
using namespace std;

vector<int> weightLog(int n, int a, int b, int lo, int hi) {
    int spare = n - 1 - abs(a - b);
    if (spare < 0 || spare % 2 != 0 || (spare > 0 && lo == hi)) return {};
    vector<int> log{a};
    int step = b > a ? 1 : -1;
    while (log.back() != b) {
        log.push_back(log.back() + step);  // viz: walk
    }
    int other = b < hi ? b + 1 : b - 1;
    for (int k = 0; k < spare / 2; k++) {
        log.push_back(other);  // viz: away
        log.push_back(b);
    }
    return log;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b, lo, hi;
    cin >> n >> a >> b >> lo >> hi;
    vector<int> log = weightLog(n, a, b, lo, hi);
    if (log.empty()) cout << -1;
    for (int w : log) cout << w << ' ';
    cout << '\n';
    return 0;
}
