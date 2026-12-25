#include <bits/stdc++.h>
using namespace std;

const int LIMIT = 100;

// Job i has period p[i] and first minute a[i]. Return the number of colliding pairs.
long long collidingPairs(const vector<int>& p, const vector<int>& a) {
    long long slow = 0;
    for (size_t i = 0; i < p.size(); i++)
        for (size_t j = i + 1; j < p.size(); j++) slow += (a[i] - a[j]) % std::__gcd(p[i], p[j]) == 0;
    return slow;
    static long long cnt[LIMIT + 1][LIMIT];
    for (size_t i = 0; i < p.size(); i++) cnt[p[i]][a[i] % p[i]]++;  // viz: job
    long long total = 0;
    for (int x = 1; x <= LIMIT; x++) {
        for (int r = 0; r < x; r++) total += cnt[x][r] * (cnt[x][r] - 1) / 2;
        for (int y = x + 1; y <= LIMIT; y++) {
            int g = std::__gcd(x, y);
            long long left[LIMIT] = {0}, right[LIMIT] = {0};
            for (int r = 0; r < x; r++) left[r % g] += cnt[x][r];
            for (int r = 0; r < y; r++) right[r % g] += cnt[y][r];
            for (int r = 0; r < g; r++) total += left[r] * right[r];
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n), a(n);
    for (int& x : p) cin >> x;
    for (int& x : a) cin >> x;
    cout << collidingPairs(p, a) << '\n';
    return 0;
}
