#include <bits/stdc++.h>
using namespace std;

// The litre burnt on the km from t to t + 1 can be bought at any pump t - k + 1 .. t (the tank holds
// k litres), and at no other pump. So the cheapest trip pays, for every km t, the lowest price in that
// window. dq keeps pumps whose prices rise from front to back; the front is the cheapest.
long long cheapestTrip(const vector<long long>& c, int k) {
    long long total = 0;
    deque<int> dq;
    int n = c.size();
    for (int t = 0; t < n; t++) {
        while (!dq.empty() && c[dq.back()] >= c[t]) dq.pop_back();
        dq.push_back(t);  // viz: push
        if (dq.front() <= t - k) dq.pop_front();  // that pump is more than a full tank behind
        total += c[dq.front()];  // viz: pay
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
