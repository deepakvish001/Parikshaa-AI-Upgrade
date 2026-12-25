#include <bits/stdc++.h>
using namespace std;

// Return the n heights from front to back, or an empty vector when no line works.
vector<int> floatLine(int n, int m, long long k) {
    long long need = k - n;
    long long low = (long long)(m - 1) * m / 2;
    long long high = (long long)(m - 1) * (2LL * n - m) / 2;
    if (need < low || need > high) return {};
    vector<int> seen;
    for (int v = 1; v < m; v++) seen.push_back(v);
    long long extra = need - low;
    for (int i = m - 2; extra > 0; i--) {
        long long step = std::min(extra, (long long)(n - m));
        seen[i] += step;
        extra -= step;
    }
    seen.push_back(n);
    vector<char> chosen(n + 1, 0);
    for (int v : seen) chosen[v] = 1;
    vector<int> line;
    int lowH = 1;
    for (int tall : seen) {
        line.push_back(tall);  // viz: tall
        for (; lowH < tall; lowH++) {
            if (!chosen[lowH]) line.push_back(lowH);  // viz: fill
        }
    }
    return line;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<int> line = floatLine(n, m, k);
    if (line.empty()) {
        cout << -1 << '\n';
        return 0;
    }
    for (int i = 0; i < n; i++) cout << line[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
