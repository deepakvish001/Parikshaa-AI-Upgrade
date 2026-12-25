#include <bits/stdc++.h>
using namespace std;

// h[i] is the hours of job i + 1. Return the number of plans modulo 10^9 + 7.
int countPlans(int H, int R, const vector<int>& h) {
    const long long M = 1000000007;
    int n = h.size();
    vector<long long> before(n + 1, 0), every(n + 2, 0), calm(n + 2, 0);
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + h[i];
    every[1] = 1;
    calm[1] = 1;
    int low = 0, mid = 0;
    long long normal = 1, lng = 0;
    for (int i = 1; i <= n; i++) {
        while (before[i] - before[low] > R) low++;
        while (mid < i && before[i] - before[mid] >= H) mid++;
        normal = (every[i] - every[mid] + M) % M;
        lng = (calm[mid] - calm[low] + M) % M;
        every[i + 1] = (every[i] + normal + lng) % M;
        calm[i + 1] = (calm[i] + normal) % M;  // viz: day
    }
    return (normal + lng) % M;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, H, R;
    cin >> n >> H >> R;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << countPlans(H, R, h) << '\n';
    return 0;
}
