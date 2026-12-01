#include <bits/stdc++.h>
using namespace std;

// x < m <= 10^9, so x * x is up to about 10^18: it needs 64 bits (long long).
long long nextToken(long long x, long long c, long long m) {
    return (x * x + c) % m;
}

// Floyd on the sequence x0, f(x0), f(f(x0)), ... with f(x) = (x * x + c) mod m.
pair<long long, long long> repeatInfo(long long x0, long long c, long long m) {
    long long slow = nextToken(x0, c, m);
    long long fast = nextToken(nextToken(x0, c, m), c, m);  // viz: move
    while (slow != fast) {
        slow = nextToken(slow, c, m);
        fast = nextToken(nextToken(fast, c, m), c, m);  // viz: move
    }
    // mu: the number of tokens before the loop. Restart slow at x0, move both one press at a time.
    long long mu = 0;
    slow = x0;
    while (slow != fast) {
        slow = nextToken(slow, c, m);
        fast = nextToken(fast, c, m);
        mu++;  // viz: walk
    }
    // lam: walk once round the loop from its first token.
    long long lam = 1;
    long long cur = nextToken(slow, c, m);
    while (cur != slow) {
        cur = nextToken(cur, c, m);
        lam++;  // viz: lap
    }
    // The first press that shows an old token is press mu + lam.
    return {mu + lam, lam};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long m, c, x0;
        cin >> m >> c >> x0;
        pair<long long, long long> r = repeatInfo(x0, c, m);
        out += to_string(r.first) + " " + to_string(r.second) + "\n";
    }
    cout << out;
    return 0;
}
