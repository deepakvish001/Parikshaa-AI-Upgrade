#include <bits/stdc++.h>
using namespace std;

// lo[i] and hi[i] limit x[i] - x[i-1] (index 0 is not used). Fill marks and return the cost.
long long wickPlan(int n, const vector<long long>& t, const vector<long long>& w, const vector<long long>& lo,
                   const vector<long long>& hi, vector<long long>& marks) {
    priority_queue<pair<long long, long long>> left;
    priority_queue<pair<long long, long long>, vector<pair<long long, long long>>, greater<pair<long long, long long>>> right;
    long long sl = 0, sr = 0, cost = 0;
    vector<long long> anchor(n);
    for (int i = 0; i < n; i++) {
        if (i) { sl += lo[i]; sr += hi[i]; }
        left.push({t[i] - sl, w[i]});
        right.push({t[i] - sr, w[i]});
        while (true) {
            long long a = left.top().first + sl, b = right.top().first + sr;
            if (a <= b) break;
            auto p = left.top();
            auto q = right.top();
            long long m = min(p.second, q.second);
            cost += m * (a - b);
            left.pop();
            right.pop();
            if (p.second > m) left.push({p.first, p.second - m});
            if (q.second > m) right.push({q.first, q.second - m});
            left.push({b - sl, m});
            right.push({a - sr, m});
            break;
        }
        anchor[i] = left.top().first + sl;  // viz: eve
    }
    marks.assign(n, 0);
    marks[n - 1] = anchor[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        marks[i] = min(max(anchor[i], marks[i + 1] - hi[i + 1]), marks[i + 1] - lo[i + 1]);  // viz: back
    }
    return cost;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n), w(n), lo(n), hi(n), marks;
    for (int i = 0; i < n; i++) {
        cin >> t[i] >> w[i];
        if (i) cin >> lo[i] >> hi[i];
    }
    cout << wickPlan(n, t, w, lo, hi, marks) << '\n';
    for (int i = 0; i < n; i++) cout << marks[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
