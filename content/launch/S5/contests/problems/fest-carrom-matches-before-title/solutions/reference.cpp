#include <bits/stdc++.h>
using namespace std;

// n players, the champion starts at seat p. Return her number of matches.
int matchesPlayed(long long n, long long p) {
    int played = 0;
    while (n > 1) {
        if (p != n || n % 2 == 0) played++;
        p = (p + 1) / 2;
        n = (n + 1) / 2;  // viz: round
    }
    return played;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, p;
        cin >> n >> p;
        cout << matchesPlayed(n, p) << '\n';
    }
    return 0;
}
