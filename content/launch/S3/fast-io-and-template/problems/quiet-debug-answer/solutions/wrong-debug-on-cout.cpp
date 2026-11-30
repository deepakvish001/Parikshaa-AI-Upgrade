#include <bits/stdc++.h>
using namespace std;

// Bug: the debug line goes to cout, the same stream as the answer. The judge reads it as part of
// the output, so even day 1 is wrong: the 1st line printed is "day 1: x=...", not the balance.
void debug(int day, long long x, long long bal, long long best) {
    cout << "day " + to_string(day) + ": x=" + to_string(x) + " bal=" + to_string(bal) + " best=" + to_string(best) + "\n";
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
        // bestDay == 0 means "no day seen yet". Strictly greater keeps the FIRST day of the best.
        if (bestDay == 0 || bal > best) {
            best = bal;
            bestDay = i;
        }
        debug(i, x, bal, best);
    }
    out += to_string(best) + " " + to_string(bestDay) + "\n";
    cout << out;
    return 0;
}
