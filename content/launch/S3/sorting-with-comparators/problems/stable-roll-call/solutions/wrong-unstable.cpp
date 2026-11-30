#include <bits/stdc++.h>
using namespace std;

// Bug: std::sort instead of stable_sort. On small inputs (up to 16 items) libstdc++ uses insertion
// sort, which happens to be stable, so the samples pass. On large inputs introsort's partitions
// move children of the same class past each other, and the order inside a class is lost.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<string, int>> p(n);
    for (auto& q : p) cin >> q.first >> q.second;
    sort(p.begin(), p.end(), [](const pair<string, int>& x, const pair<string, int>& y) {
        return x.second < y.second;
    });
    string out;
    for (int i = 0; i < n; i++) out += p[i].first + ' ' + to_string(p[i].second) + '\n';
    cout << out;
    return 0;
}
