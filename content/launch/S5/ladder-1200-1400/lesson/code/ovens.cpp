#include <bits/stdc++.h>
using namespace std;

// Mixed example 1: give every job to one of k ovens so that the busiest oven
// finishes as early as possible. n is at most 12, so we may try the choices.

vector<int> jobs;
vector<int> loadOf;
int best;
long long calls;

void place(int i, int curMax) {
    calls++;
    if (curMax >= best) return;               // prune: already no better than the best
    if (i == (int)jobs.size()) { best = curMax; return; }
    for (int o = 0; o < (int)loadOf.size(); o++) {
        bool seen = false;                    // prune: two ovens with the same load are the same choice
        for (int p = 0; p < o; p++) if (loadOf[p] == loadOf[o]) seen = true;
        if (seen) continue;
        loadOf[o] += jobs[i];
        place(i + 1, max(curMax, loadOf[o]));
        loadOf[o] -= jobs[i];                 // undo the choice
    }
}

int greedy(vector<int> js, int k) {
    // Biggest job first, always to the oven that is free first.
    priority_queue<int, vector<int>, greater<int>> pq;   // a min-heap needs greater<int>
    for (int o = 0; o < k; o++) pq.push(0);
    int worst = 0;
    for (int x : js) {
        int t = pq.top(); pq.pop();
        pq.push(t + x);
        worst = max(worst, t + x);
    }
    return worst;
}

void solve(vector<int> js, int k) {
    sort(js.rbegin(), js.rend());             // big jobs first: bad branches die early
    jobs = js;
    loadOf.assign(k, 0);
    calls = 0;
    best = INT_MAX;
    int g = greedy(js, k);
    best = g + 1;                             // the greedy answer is a ready upper bound
    place(0, 0);
    cout << "jobs";
    for (int x : js) cout << " " << x;
    cout << " on " << k << " ovens: greedy " << g << ", best " << best << ", calls " << calls << "\n";
}

int main() {
    solve({3, 3, 2, 2, 2}, 2);
    solve({8, 7, 6, 5, 4, 3, 2, 1}, 3);
    solve({10, 10, 9, 8, 7, 6, 5, 4, 3, 2, 2, 1}, 4);
    return 0;
}
