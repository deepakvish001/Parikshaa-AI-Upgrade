#include <bits/stdc++.h>
using namespace std;

struct Part {
    int level, first, end;
};

struct Job {
    int lo, hi;
    vector<Part> cells;
};

// a[i][j] and w[i][j] are the setting and the cost of an alarm. Return the least total cost.
long long leastCost(int r, int c, const vector<vector<int>>& a, const vector<vector<int>>& w) {
    vector<int> values;
    for (auto& row : a) values.insert(values.end(), row.begin(), row.end());
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    long long cost = 0;
    // a job: the final settings of these cells lie in values[lo..hi]
    vector<Job> jobs(1);
    jobs[0].lo = 0;
    jobs[0].hi = (int)values.size() - 1;
    for (int i = 0; i < r; i++) jobs[0].cells.push_back({i, 0, c});
    vector<int> low, pick, from;
    while (!jobs.empty()) {
        Job job = move(jobs.back());
        jobs.pop_back();
        if (job.lo == job.hi) {
            for (auto& p : job.cells)
                for (int j = p.first; j < p.end; j++)
                    cost += (long long)w[p.level][j] * abs(a[p.level][j] - values[job.lo]);
            continue;
        }
        int mid = (job.lo + job.hi) / 2;
        int many = (int)job.cells.size();
        // low[from[k] + x]: the best of part k and the parts below it when part k cuts at first + x or before
        from.assign(many, 0);
        low.clear();
        pick.clear();
        for (int k = many - 1; k >= 0; k--) {
            Part p = job.cells[k];
            from[k] = (int)low.size();
            int total = 0, best = INT_MAX, at = p.first;
            for (int j = p.first; j <= p.end; j++) {
                int t = total;
                if (k + 1 < many) {
                    const Part& u = job.cells[k + 1];
                    t += low[from[k + 1] + min(j, u.end) - u.first];
                }
                if (t < best) best = t, at = j;
                low.push_back(best);
                pick.push_back(at);
                if (j < p.end) total += a[p.level][j] > values[mid] ? w[p.level][j] : -w[p.level][j];
            }
        }
        Job small{job.lo, mid, {}}, large{mid + 1, job.hi, {}};
        int cut = c;
        for (int k = 0; k < many; k++) {
            Part p = job.cells[k];
            cut = pick[from[k] + min(cut, p.end) - p.first];  // viz: cut
            if (cut > p.first) small.cells.push_back({p.level, p.first, cut});
            if (cut < p.end) large.cells.push_back({p.level, cut, p.end});
        }
        if (!large.cells.empty()) jobs.push_back(move(large));
        if (!small.cells.empty()) jobs.push_back(move(small));
    }
    return cost;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<vector<int>> a(r, vector<int>(c)), w = a;
    for (auto& row : a)
        for (int& x : row) cin >> x;
    for (auto& row : w)
        for (int& x : row) cin >> x;
    cout << leastCost(r, c, a, w) << '\n';
    return 0;
}
