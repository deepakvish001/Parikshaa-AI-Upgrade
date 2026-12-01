#include <bits/stdc++.h>
using namespace std;

template <typename A, typename B>
struct Pair {
    A first;
    B second;
};

// Bug: sorts by score only. Entries with equal scores come out in whatever order
// std::sort leaves them, not by name.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Pair<string, int>> pairs(n);
    for (auto& p : pairs) cin >> p.first >> p.second;
    sort(pairs.begin(), pairs.end(), [](const Pair<string, int>& x, const Pair<string, int>& y) {
        return x.second > y.second;
    });
    string out;
    for (const auto& p : pairs) out += p.first + ' ' + to_string(p.second) + '\n';
    cout << out;
    return 0;
}
