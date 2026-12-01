#include <bits/stdc++.h>
using namespace std;

long long cheapestTrip(const vector<long long>& c, int k) {
    long long total = 0;
    deque<int> dq;
    int n = c.size();
    for (int t = 0; t < n; t++) {
        while (!dq.empty() && c[dq.back()] >= c[t]) dq.pop_back();
        dq.push_back(t);
        if (dq.front() < t - k) dq.pop_front();  // bug: keeps pump t - k, so a litre may travel k + 1 km
        total += c[dq.front()];
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> c(n);
    for (auto& x : c) cin >> x;
    cout << cheapestTrip(c, k) << '\n';
    return 0;
}
