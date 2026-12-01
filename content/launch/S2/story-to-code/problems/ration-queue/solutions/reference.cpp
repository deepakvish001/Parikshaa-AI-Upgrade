#include <bits/stdc++.h>
using namespace std;

// One counter. A person starts at their arrival time or when the counter is
// free, whichever is later, and finishes s minutes after starting.
// Finish times can reach about 5 * 10^13, so every time is a long long.
vector<long long> finishTimes(const vector<long long>& arrive, long long s) {
    int n = arrive.size();
    vector<long long> finish(n);
    long long free = 0;
    for (int i = 0; i < n; i++) {
        long long start = max(arrive[i], free);
        finish[i] = start + s;  // viz: serve
        free = finish[i];
    }
    return finish;
}

// The wait is the time in the queue before the counter starts on you.
long long longestWait(const vector<long long>& arrive, const vector<long long>& finish, long long s) {
    long long best = 0;
    for (int i = 0; i < (int)arrive.size(); i++) {
        long long wait = finish[i] - arrive[i] - s;
        if (wait > best) best = wait;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long s;
    cin >> n >> s;
    vector<long long> arrive(n);
    for (int i = 0; i < n; i++) cin >> arrive[i];
    vector<long long> finish = finishTimes(arrive, s);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(finish[i]);
    }
    out += '\n';
    out += to_string(longestWait(arrive, finish, s));
    out += '\n';
    cout << out;
    return 0;
}
