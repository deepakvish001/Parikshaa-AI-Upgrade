#include <bits/stdc++.h>
using namespace std;

// how many rings happen at minutes <= x
long long ringsUpTo(long long s, long long k, long long x) {
    if (x < s) return 0;
    return (x - s) / k + 1;
}

// the bell rings at s, s+k, s+2k, ... Return the rings in [low, high].
long long countBells(long long s, long long k, long long low, long long high) {
    return ringsUpTo(s, k, high) - ringsUpTo(s, k, low - 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long s, k;
    int q;
    cin >> s >> k >> q;
    vector<long long> answers;
    for (int i = 0; i < q; i++) {
        long long low, high;
        cin >> low >> high;
        answers.push_back(countBells(s, k, low, high));  // viz: period
    }
    for (long long x : answers) cout << x << '\n';
    return 0;
}
