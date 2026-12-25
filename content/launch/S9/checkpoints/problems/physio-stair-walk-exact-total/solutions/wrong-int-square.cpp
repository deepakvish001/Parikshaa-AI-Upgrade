#include <bits/stdc++.h>
using namespace std;

// Return a walk of n minutes with effort s as a string of U and D, or "NO".
string stairWalk(int n, long long s) {
    long long m = n / 2;
    int top = (int)((unsigned)m * (unsigned)m);
    if (n % 2 == 1 || s < m || s > top || (s - m) % 2 == 1) return "NO";
    long long extra = (s - m) / 2;
    string walk(n, 'D');
    for (long long k = 0; k < m; k++) {
        long long early = std::min(k, extra);  // viz: early
        extra -= early;
        walk[2 * k - early] = 'U';  // viz: place
    }
    return walk;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        int n;
        long long s;
        cin >> n >> s;
        cout << stairWalk(n, s) << '\n';
    }
    return 0;
}
