#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> h(n), s(m);   // hunger levels, laddoo sizes
    for (auto &v : h) cin >> v;
    for (auto &v : s) cin >> v;
    int fed = 0;
    // TODO: the largest number of children who can be fed
    cout << fed << '\n';
    return 0;
}
