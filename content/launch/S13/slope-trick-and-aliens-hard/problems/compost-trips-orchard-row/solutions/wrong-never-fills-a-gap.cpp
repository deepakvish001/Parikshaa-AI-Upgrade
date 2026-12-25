#include <bits/stdc++.h>
using namespace std;

// What the total gain loses each time one segment is given up, at height h.
void levelLosses(int n, const vector<int>& a, const vector<int>& w, int h, vector<long long>& gains) {
    vector<long long> run;
    for (int i = 0; i < n; i++) {
        long long v = a[i] >= h ? w[i] : -w[i];
        if (!run.empty() && (run.back() > 0) == (v > 0)) run.back() += v;
        else if (!run.empty() || v > 0) run.push_back(v);
    }
    if (run.back() < 0) run.pop_back();
    for (long long r : run) if (r > 0) gains.push_back(r);
    if (!run.empty()) return;
    int m = run.size();
    vector<int> before(m), after(m);
    vector<char> alive(m, 1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    for (int i = 0; i < m; i++) {
        before[i] = i - 1;
        after[i] = i + 1;
        heap.push({llabs(run[i]), i});
    }
    int left = (m + 1) / 2;
    while (left > 0) {
        auto [size, i] = heap.top();
        heap.pop();
        if (!alive[i] || llabs(run[i]) != size) continue;
        gains.push_back(size);
        left--;
        int x = before[i], y = after[i];
        if (x < 0 || y >= m) {
            // an end run: it goes away together with the gap next to it
            alive[i] = 0;
            if (y < m) {
                alive[y] = 0;
                before[after[y]] = -1;
            } else if (x >= 0) {
                alive[x] = 0;
                after[before[x]] = m;
            }
            continue;
        }
        run[i] += run[x] + run[y];
        alive[x] = alive[y] = 0;
        before[i] = before[x];
        after[i] = after[y];
        if (before[i] >= 0) after[before[i]] = i;
        if (after[i] < m) before[after[i]] = i;
        heap.push({llabs(run[i]), i});
    }
}

// Return the least loss for every number in trips.
vector<long long> leastLosses(int n, const vector<int>& a, const vector<int>& w, const vector<int>& trips) {
    vector<long long> gains;
    int top = *max_element(a.begin(), a.end());
    for (int h = 1; h <= top; h++) {
        levelLosses(n, a, w, h, gains);  // viz: level
    }
    sort(gains.rbegin(), gains.rend());
    long long total = 0;
    for (int i = 0; i < n; i++) total += (long long)a[i] * w[i];
    vector<long long> loss(1, total);
    for (long long g : gains) loss.push_back(loss.back() - g);
    vector<long long> answer;
    for (int k : trips) answer.push_back(loss[min<size_t>(k, gains.size())]);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), w(n), trips(q);
    for (int& x : a) cin >> x;
    for (int& x : w) cin >> x;
    for (int& x : trips) cin >> x;
    for (long long x : leastLosses(n, a, w, trips)) cout << x << '\n';
    return 0;
}
