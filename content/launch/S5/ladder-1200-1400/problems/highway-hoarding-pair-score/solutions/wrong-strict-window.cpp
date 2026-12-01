#include <bits/stdc++.h>
using namespace std;

// Wrong: treats a pair as allowed only when x[j] - x[i] < k. The statement allows a gap of
// exactly k, so pairs at the full distance are thrown away.
int main() {
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> x(n), h(n);
    for (auto& v : x) cin >> v;
    for (auto& v : h) cin >> v;
    deque<int> dq;
    bool found = false;
    long long best = 0;
    for (int j = 0; j < n; j++) {
        while (!dq.empty() && x[dq.front()] <= x[j] - k) dq.pop_front();
        if (!dq.empty()) {
            int i = dq.front();
            long long s = h[i] - x[i] + h[j] + x[j];
            if (!found || s > best) { found = true; best = s; }
        }
        while (!dq.empty() && h[dq.back()] - x[dq.back()] <= h[j] - x[j]) dq.pop_back();
        dq.push_back(j);
    }
    if (found) cout << best << '\n';
    else cout << "NO PAIR\n";
    return 0;
}
