#include <bits/stdc++.h>
using namespace std;

// A print press does one job at a time, from minute 0. Job i has w pages and must
// end by minute d. At speed s (pages per minute) it takes ceil(w / s) minutes.
// Find the smallest whole speed that meets every deadline.
// Greedy check: earliest deadline first. Binary search: a faster press never hurts.
unsigned long long seed = 123;
int rnd(int lo, int hi) {
    seed = (seed * 1103515245ULL + 12345ULL) % 2147483648ULL;
    return lo + (int)(seed % (unsigned long long)(hi - lo + 1));
}

// jobs sorted by deadline; returns -1 if all end in time, else the first late job
int firstLate(const vector<array<long long, 2>>& job, long long s) {  // {deadline, pages}
    long long clock = 0;
    for (int i = 0; i < (int)job.size(); i++) {
        clock += (job[i][1] + s - 1) / s;  // ceil(w / s) without floating point
        if (clock > job[i][0]) return i;
    }
    return -1;
}

long long smallestSpeed(vector<array<long long, 2>> job, bool show) {
    sort(job.begin(), job.end());
    long long lo = 1, hi = 0;
    for (auto& j : job) hi = max(hi, j[1]);
    if (firstLate(job, hi) != -1) return -1;  // even 1 minute per job is too slow
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        int late = firstLate(job, mid);
        if (show) {
            cout << "try speed " << mid << ": ";
            if (late == -1) cout << "all on time\n";
            else cout << "the job due at minute " << job[late][0] << " is late\n";
        }
        if (late == -1) hi = mid; else lo = mid + 1;
    }
    return lo;
}

int main() {
    vector<array<long long, 2>> job = {{9, 90}, {4, 40}, {15, 120}, {10, 30}, {17, 60}};  // {deadline, pages}
    long long ans = smallestSpeed(job, true);  // prints its tries first
    cout << "smallest speed: " << ans << "\n";

    int tests = 1000, same = 0;
    for (int t = 0; t < tests; t++) {
        int n = rnd(1, 6);
        vector<array<long long, 2>> r(n);
        for (auto& j : r) j = {rnd(1, 30), rnd(1, 60)};
        long long slow = -1;  // try every speed from 1 up
        vector<array<long long, 2>> sorted = r;
        sort(sorted.begin(), sorted.end());
        for (long long s = 1; s <= 60; s++)
            if (firstLate(sorted, s) == -1) { slow = s; break; }
        if (smallestSpeed(r, false) == slow) same++;
    }
    cout << "random tests: " << same << " of " << tests << " match a linear scan\n";
}
