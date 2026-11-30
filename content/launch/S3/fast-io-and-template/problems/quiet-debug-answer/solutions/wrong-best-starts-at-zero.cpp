#include <bits/stdc++.h>
using namespace std;

// Debug lines go to clog: standard error, like cerr, but with a buffer. The judge compares only
// cout, so this line may stay in the submitted code. (cerr also works; it writes every line at
// once, which is slower for 10^4 lines.)
void debug(int day, long long x, long long bal, long long best) {
    clog << "day " + to_string(day) + ": x=" + to_string(x) + " bal=" + to_string(bal) + " best=" + to_string(best) + "\n";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // The balance reaches 10^13 in size: long long, not int.
    long long bal = 0, best = 0;
    int bestDay = 0;
    string out;
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        bal += x;
        out += to_string(bal);
        out += '\n';
        // Bug: best starts at the opening balance 0 and only a balance above 0 replaces it. If every
        // balance is 0 or below, the last line stays "0 0".
        if (bal > best) {
            best = bal;
            bestDay = i;
        }
        debug(i, x, bal, best);
    }
    out += to_string(best) + " " + to_string(bestDay) + "\n";
    cout << out;
    return 0;
}
