#include <bits/stdc++.h>
using namespace std;

// Our own generic pair: A and B can be any types. Here A = string (name), B = int (score).
// int is enough: |score| <= 10^9 < 2^31 - 1, and we never subtract two scores.
template <typename A, typename B>
struct Pair {
    A first;
    B second;
};

// Higher score first; equal scores by name, A to Z. Compare, never subtract.
template <typename A, typename B>
bool ranksBefore(const Pair<A, B>& x, const Pair<A, B>& y) {
    if (x.second != y.second) return x.second > y.second;
    return x.first < y.first;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Pair<string, int>> pairs;
    pairs.reserve(n);
    for (int i = 0; i < n; i++) {
        string name;
        int score;
        cin >> name >> score;
        pairs.push_back({name, score});                         // viz: read
    }
    sort(pairs.begin(), pairs.end(), ranksBefore<string, int>); // viz: sorted
    string out;
    for (const auto& p : pairs) {
        out += p.first + ' ' + to_string(p.second) + '\n';      // viz: emit
    }
    cout << out;
    return 0;
}
