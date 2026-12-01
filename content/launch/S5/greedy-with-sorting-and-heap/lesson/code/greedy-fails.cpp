#include <bits/stdc++.h>
using namespace std;

// When greedy fails: jobs now take t hours (not 1), with a deadline and a profit.
// The tempting greedy: deadline order, and when the clock is late, drop the job
// with the smallest profit. A brute force shows that it is wrong.
unsigned long long seed = 1;
int rnd(int lo, int hi) {
    seed = (seed * 1103515245ULL + 12345ULL) % 2147483648ULL;
    return lo + (int)(seed % (unsigned long long)(hi - lo + 1));
}

long long greedy(vector<array<int, 3>> job) {  // {deadline, hours, profit}
    sort(job.begin(), job.end());
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> kept;  // (profit, hours), smallest first
    long long clock = 0, total = 0;
    for (auto [d, t, p] : job) {
        kept.push({p, t});
        clock += t;
        total += p;
        while (clock > d) {
            clock -= kept.top().second;
            total -= kept.top().first;
            kept.pop();
        }
    }
    return total;
}

long long brute(vector<array<int, 3>> job) {
    sort(job.begin(), job.end());
    int n = job.size();
    long long best = 0;
    for (int mask = 0; mask < (1 << n); mask++) {
        long long clock = 0, total = 0;
        bool ok = true;
        for (int i = 0; i < n; i++)
            if (mask >> i & 1) {
                clock += job[i][1];
                total += job[i][2];
                if (clock > job[i][0]) ok = false;
            }
        if (ok) best = max(best, total);
    }
    return best;
}

int main() {
    vector<array<int, 3>> small = {{2, 2, 3}, {2, 1, 2}, {2, 1, 2}};  // {deadline, hours, profit}
    cout << "3 jobs, all due by hour 2: (2 h, 3), (1 h, 2), (1 h, 2)\n";
    cout << "greedy: " << greedy(small) << ", brute force: " << brute(small) << "\n";

    int tests = 2000, wrong = 0;
    for (int k = 0; k < tests; k++) {
        int n = rnd(1, 8);
        vector<array<int, 3>> r(n);
        for (auto& x : r) x = {rnd(1, 12), rnd(1, 5), rnd(1, 20)};
        if (greedy(r) != brute(r)) wrong++;
    }
    cout << "random tests: greedy is wrong in " << wrong << " of " << tests << "\n";

    int unitWrong = 0;  // the same greedy with every job 1 hour long
    for (int k = 0; k < tests; k++) {
        int n = rnd(1, 8);
        vector<array<int, 3>> r(n);
        for (auto& x : r) x = {rnd(1, 6), 1, rnd(1, 20)};
        if (greedy(r) != brute(r)) unitWrong++;
    }
    cout << "with 1-hour jobs: wrong in " << unitWrong << " of " << tests << "\n";
}
