#include <bits/stdc++.h>
using namespace std;

long long leastLoss(int n, const vector<long long>& t, const vector<long long>& c, const vector<long long>& h) {
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return t[a] * c[b] < t[b] * c[a]; });
    long long later = accumulate(c.begin(), c.end(), 0LL);
    long long clock = 0, total = 0, gain = 0;
    for (int i : order) {
        clock += t[i];
        later -= c[i];
        total = (int)(total + c[i] * clock);
        gain = std::max(gain, c[i] * clock + t[i] * later - h[i]);  // viz: file
    }
    return total - gain;
}

int main() {
    int n;
    cin >> n;
    vector<long long> t(n), c(n), h(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> c[i] >> h[i];
    cout << leastLoss(n, t, c, h) << '\n';
    return 0;
}
