#include <bits/stdc++.h>
using namespace std;

// Worked example 4: a coder starts at some rating and may solve at most k tasks.
// Task i opens only when the rating is at least need[i], and solving it adds gain[i].
// Sort by need (to open tasks in order), heap by gain (to pick the best open task).
unsigned long long seed = 8;
int rnd(int lo, int hi) {
    seed = (seed * 1103515245ULL + 12345ULL) % 2147483648ULL;
    return lo + (int)(seed % (unsigned long long)(hi - lo + 1));
}

long long greedyRating(long long rating, int k, vector<array<long long, 2>> task, bool show) {  // {need, gain}
    sort(task.begin(), task.end());
    priority_queue<long long> open;  // gains of the tasks we may solve now
    size_t next = 0;
    for (int step = 1; step <= k; step++) {
        while (next < task.size() && task[next][0] <= rating) open.push(task[next++][1]);
        if (open.empty()) break;  // nothing is open: stop early
        rating += open.top();
        if (show) cout << "step " << step << ": " << open.size() << " open, take +" << open.top() << ", rating " << rating << "\n";
        open.pop();
    }
    return rating;
}

// Brute force: try every order of every choice, up to k tasks.
long long brute(long long rating, int k, const vector<array<long long, 2>>& task, vector<bool>& used) {
    long long best = rating;
    if (k == 0) return best;
    for (size_t i = 0; i < task.size(); i++)
        if (!used[i] && task[i][0] <= rating) {
            used[i] = true;
            best = max(best, brute(rating + task[i][1], k - 1, task, used));
            used[i] = false;
        }
    return best;
}

int main() {
    vector<array<long long, 2>> task = {{0, 5}, {12, 20}, {15, 4}, {10, 3}, {30, 50}, {16, 9}, {35, 1}};
    long long r = greedyRating(10, 3, task, true);
    cout << "final rating: " << r << "\n";

    int tests = 2000, same = 0;
    for (int t = 0; t < tests; t++) {
        int n = rnd(1, 7), k = rnd(1, 4);
        long long start = rnd(0, 10);
        vector<array<long long, 2>> s(n);
        for (auto& x : s) x = {rnd(0, 25), rnd(1, 10)};
        vector<bool> used(n, false);
        if (greedyRating(start, k, s, false) == brute(start, k, s, used)) same++;
    }
    cout << "random tests: " << same << " of " << tests << " match brute force\n";
}
