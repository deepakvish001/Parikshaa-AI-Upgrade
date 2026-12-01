#include <bits/stdc++.h>
using namespace std;

// Returns the run order (ids from 1) and puts the total waiting time into wait.
vector<int> runOrder(const vector<long long>& a, const vector<long long>& d, const vector<int>& p, long long& wait) {
    int n = a.size();
    // Jobs in order of arrival (ties by id), so we can let them in one by one as time passes.
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) {
        if (a[x] != a[y]) return a[x] < a[y];
        return x < y;
    });
    // The waiting room: a min-heap of (-priority, arrival, id). The top is the job to run next.
    typedef tuple<int, long long, int> Item;
    priority_queue<Item, vector<Item>, greater<Item>> heap;
    long long t = 0;
    int ptr = 0;
    wait = 0;
    vector<int> done;
    while ((int)done.size() < n) {
        if (heap.empty() && a[order[ptr]] > t) {
            // Nobody is waiting: the server sits idle until the next job arrives.
            t = a[order[ptr]];  // viz: idle
        }
        while (ptr < n && a[order[ptr]] <= t) {
            int j = order[ptr];
            heap.push({-p[j], a[j], j});  // viz: join
            ptr++;
        }
        auto [negp, arr, i] = heap.top();
        heap.pop();
        wait += t - a[i];
        t += d[i];  // viz: run
        done.push_back(i + 1);
    }
    return done;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), d(n);
    vector<int> p(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> d[i] >> p[i];
    long long wait;
    vector<int> done = runOrder(a, d, p, wait);
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(done[i]);
    }
    out += '\n';
    out += to_string(wait);
    out += '\n';
    cout << out;
    return 0;
}
