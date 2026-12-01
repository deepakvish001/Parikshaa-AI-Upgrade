#include <bits/stdc++.h>
using namespace std;

// Job i arrives at a[i], runs for d[i] and has priority p[i] (bigger is more urgent).
// Return the run order as ids from 1, and put the total waiting time (64 bits) into wait.
// When the server is free it runs the waiting job with the highest priority, then the earliest
// arrival, then the smallest id; if nobody is waiting it sits idle until the next arrival.
// Suggested: sort by arrival, and a priority_queue of the jobs that have arrived.
vector<int> runOrder(const vector<long long>& a, const vector<long long>& d, const vector<int>& p, long long& wait) {
    // TODO: your code here
    wait = 0;
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
