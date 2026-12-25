#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// Return the money carried, added over all shifts, modulo 1000000007.
long long totalCarried(long long c, const vector<long long>& a) {
    int n = a.size();
    deque<pair<long long, long long>> groups;
    long long offset = 0, total = 0;
    for (int i = 0; i < n; i++) {
        groups.push_front({-offset, 1});
        offset += a[i];
        long long moved = 0, many = 0;
        while (!groups.empty() && groups.back().first + offset > c) {
            moved += (groups.back().first + offset - c) * groups.back().second;
            many += groups.back().second;
            groups.pop_back();
        }
        if (many) groups.push_back({c - offset, many});
        many = 0;
        while (!groups.empty() && groups.front().first + offset < 0) {
            moved -= (groups.front().first + offset) * groups.front().second;
            many += groups.front().second;
            groups.pop_front();
        }
        if (many) groups.push_front({-offset, many});
        total = (total + moved % MOD * (n - i)) % MOD;  // viz: step
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long c;
    cin >> n >> c;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << totalCarried(c, a) << '\n';
    return 0;
}
