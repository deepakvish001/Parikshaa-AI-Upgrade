#include <bits/stdc++.h>
using namespace std;

struct Result {
    long long totalWait, lastEnd;
    int busiest;
};

// Job j (0-based) arrives at minute arrive[j] and needs dur[j] minutes on one of the machines 1..m.
// Serve jobs by arrival minute (ties: smaller job number); a job takes the free machine with the
// smallest number, or else waits for the machine that frees first (ties: smaller number).
// Return {total waiting minutes, minute the last job ends, machine with the most jobs, smallest on ties}.
Result runShop(int m, const vector<long long>& arrive, const vector<long long>& dur) {
    // TODO: your code here
    return {0, 0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
