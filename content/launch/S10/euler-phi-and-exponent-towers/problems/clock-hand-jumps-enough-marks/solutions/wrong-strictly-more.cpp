#include <bits/stdc++.h>
using namespace std;

// Return, for each value in need, how many jumps light at least that many marks.
vector<long long> countJumps(long long n, const vector<long long>& need) {
    vector<pair<long long, long long>> pairs = {{1, 1}};
    long long rest = n;
    for (long long p = 2; p * p <= rest; p++) {
        if (rest % p != 0) continue;
        size_t old = pairs.size();
        long long power = 1;
        while (rest % p == 0) {
            rest /= p;
            long long step = power * p - power;
            power *= p;
            for (size_t i = 0; i < old; i++) pairs.push_back({pairs[i].first * power, pairs[i].second * step});
        }
    }
    if (rest > 1) {
        size_t old = pairs.size();
        for (size_t i = 0; i < old; i++) pairs.push_back({pairs[i].first * rest, pairs[i].second * (rest - 1)});
    }
    sort(pairs.begin(), pairs.end());
    vector<long long> marks, tail(pairs.size() + 1, 0);
    for (auto& d : pairs) marks.push_back(d.first);
    for (int i = (int)pairs.size() - 1; i >= 0; i--) {
        tail[i] = tail[i + 1] + pairs[i].second;  // viz: add
    }
    vector<long long> out;
    for (long long value : need) {
        out.push_back(tail[upper_bound(marks.begin(), marks.end(), value) - marks.begin()]);  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    int q;
    cin >> n >> q;
    vector<long long> need(q);
    for (auto& v : need) cin >> v;
    vector<long long> out = countJumps(n, need);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
