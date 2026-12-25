#include <bits/stdc++.h>
using namespace std;

// a holds the n weights. Return {total, pairs}.
pair<int, long long> commonWeight(int n, const vector<int>& a) {
    const int S = 400000;
    vector<int> freq(S + 1, 0);
    for (int x : a) freq[x]++;
    vector<int> kinds;
    for (int v = 1; v <= S; v++)
        if (freq[v]) kinds.push_back(v);
    vector<long long> ways(2 * S + 1, 0);
    for (size_t i = 0; i < kinds.size(); i++) {
        for (size_t j = i; j < kinds.size(); j++) {
            long long cx = freq[kinds[i]], cy = freq[kinds[j]];
            long long add = i == j ? cx * (cx - 1) / 2 : cx * cy;
            ways[kinds[i] + kinds[j]] += add;  // viz: join
        }
    }
    int best = 0;
    for (int s = 1; s <= 2 * S; s++)
        if (ways[s] && ways[s] >= ways[best]) best = s;
    return {best, ways[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [total, pairsCount] = commonWeight(n, a);
    cout << total << ' ' << pairsCount << '\n';
    return 0;
}
