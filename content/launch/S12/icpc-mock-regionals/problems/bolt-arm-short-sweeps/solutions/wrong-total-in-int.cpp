#include <bits/stdc++.h>
using namespace std;

// Return the fewest sweeps of length at most L that give plate i exactly a[i] bolts.
long long fewestSweeps(const vector<long long>& a, int L) {
    int n = a.size(), head = 0, tail = 0;
    vector<pair<int, long long>> q(n);
    long long active = 0;
    int total = 0;
    for (int i = 0; i < n; i++) {
        while (head < tail && q[head].first <= i - L) {
            active -= q[head++].second;  // viz: expire
        }
        while (active > a[i]) {
            long long cut = min(active - a[i], q[head].second);
            q[head].second -= cut;  // viz: stop
            active -= cut;
            if (q[head].second == 0) head++;
        }
        if (a[i] > active) {
            q[tail++] = {i, a[i] - active};  // viz: start
            total += a[i] - active;
            active = a[i];
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    cout << fewestSweeps(a, L) << '\n';
    return 0;
}
