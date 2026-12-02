#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> slots(n);
    for (auto &s : slots) cin >> s.first >> s.second;
    int g = 0;      // TODO: how many slots Raju's shortest-first rule books
    int best = 0;   // TODO: the most slots any plan can book
    cout << g << ' ' << best << '\n' << (g == best ? "YES" : "NO") << '\n';
    return 0;
}
