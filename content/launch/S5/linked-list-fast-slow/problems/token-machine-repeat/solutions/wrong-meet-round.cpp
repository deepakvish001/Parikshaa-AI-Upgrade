#include <bits/stdc++.h>
using namespace std;

// Thinks the round where slow and fast first meet is the first press that repeats,
// so it prints the meeting round instead of mu + lam. The loop length is correct.
long long nextToken(long long x, long long c, long long m) { return (x * x + c) % m; }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long m, c, x0;
        cin >> m >> c >> x0;
        long long slow = nextToken(x0, c, m), fast = nextToken(nextToken(x0, c, m), c, m), rounds = 1;
        while (slow != fast) {
            slow = nextToken(slow, c, m);
            fast = nextToken(nextToken(fast, c, m), c, m);
            rounds++;
        }
        long long lam = 1, cur = nextToken(slow, c, m);
        while (cur != slow) { cur = nextToken(cur, c, m); lam++; }
        out += to_string(rounds) + " " + to_string(lam) + "\n";
    }
    cout << out;
    return 0;
}
