#include <bits/stdc++.h>
using namespace std;

int countBases(int m, const vector<int>& a) {
    vector<char> has(1 << m, 0), seen(1 << m, 0);
    for (int x : a) has[x] = 1;
    vector<int> d;
    for (int v = 0; v < (1 << m); v++) if (has[v]) d.push_back(v);
    long long work = 0;
    for (size_t i = 0; i < d.size() && work < 100000000; i++)
        for (size_t j = i; j < d.size(); j++, work++) seen[d[i] & d[j]] = 1;
    int total = 0;
    for (char c : seen) total += c;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countBases(m, a) << '\n';
    return 0;
}
