#include <bits/stdc++.h>
using namespace std;

// d holds the digits. Changes d into the next arrangement in dictionary order and
// returns true, or returns false (d unchanged) if d is already the largest.
// (The library has next_permutation; we write it by hand to see the three steps.)
bool nextPerm(string& d) {
    int p = (int)d.size() - 2;
    while (p >= 0 && d[p] >= d[p + 1]) p--;
    if (p < 0) {
        return false;  // viz: none
    }
    int q = (int)d.size() - 1;
    while (d[q] <= d[p]) q--;
    swap(d[p], d[q]);  // viz: swap
    reverse(d.begin() + p + 1, d.end());  // viz: tail
    return true;
}

// The smallest number bigger than n with the same digits, or -1.
// n <= 10^18, and every answer has at most 18 digits, so long long is enough.
long long nextBigger(long long n) {
    string d = to_string(n);
    if (!nextPerm(d)) return -1;
    return stoll(d);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string res;
    while (t--) {
        long long n;
        cin >> n;
        res += to_string(nextBigger(n));
        res += '\n';
    }
    cout << res;
    return 0;
}
