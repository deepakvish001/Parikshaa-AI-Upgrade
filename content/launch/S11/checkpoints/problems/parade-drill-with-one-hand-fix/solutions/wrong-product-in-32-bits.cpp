#include <bits/stdc++.h>
using namespace std;

// Return {how many cadets can be set by hand, the smallest of them}, or {0, 0}.
pair<int, int> countCadets(int n, long long m, const vector<long long>& a, const vector<long long>& b) {
    long long total = 0, weighted = 0;
    for (int i = 1; i <= n; i++) {
        long long gap = b[i - 1] - a[i - 1];
        total = ((total + gap) % m + m) % m;  // viz: add
        weighted = ((weighted + i * gap) % m + m) % m;
    }
    int found = 0, first = 0;
    for (int i = 1; i <= n; i++) {
        if ((int)((unsigned)i * (unsigned)total) % m == weighted) {  // viz: check
            found++;
            if (first == 0) first = i;
        }
    }
    return {found, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long m;
    cin >> n >> m;
    vector<long long> a(n), b(n);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    auto [found, first] = countCadets(n, m, a, b);
    cout << found << ' ' << first << '\n';
    return 0;
}
