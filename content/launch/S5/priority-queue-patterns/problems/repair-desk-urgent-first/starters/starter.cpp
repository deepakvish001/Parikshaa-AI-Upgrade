#include <bits/stdc++.h>
using namespace std;

struct DayResult {
    vector<int> done;
    long long totalWait;
    int pauses;
};

// Phone j (0-based; its number is j + 1) arrives at minute arrive[j], needs need[j] minutes of work and
// has urgency urg[j]. The technician always works on the waiting phone that comes first: higher
// urgency, then earlier arrival, then smaller number; a more urgent arrival pauses the current repair.
// Return {phone numbers in the order they are finished, total waiting minutes, number of pauses}.
DayResult runDesk(const vector<long long>& arrive, const vector<long long>& need, const vector<long long>& urg) {
    // TODO: your code here
    return {{}, 0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
