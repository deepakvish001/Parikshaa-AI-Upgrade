#include <bits/stdc++.h>
using namespace std;

long long cheapestDrive(const vector<int>& fee, int k, int m) {
    int n = fee.size();
    const long long big = 1000000000000LL;
    vector<long long> freeCost(n + 1, big), used(n + 1, big);
    freeCost[0] = 0;
    deque<int> near, late, far;
    auto slide = [](deque<int>& q, const vector<long long>& v, int i, int width) {
        while (!q.empty() && v[q.back()] >= v[i - 1]) q.pop_back();
        q.push_back(i - 1);
        if (q.front() < i - width) q.pop_front();
        return v[q.front()];
    };
    for (int i = 1; i <= n; i++) {
        long long a = slide(near, freeCost, i, k);
        long long b = slide(late, used, i, k);
        long long c = slide(far, used, i, m);
b = min(b, slide(near, freeCost, i, m));
        if (fee[i - 1] >= 0) {
            freeCost[i] = min(big, a + fee[i - 1]);
            used[i] = min(big, min(b, c) + fee[i - 1]);  // viz: stop
        }
    }
    long long result = min(freeCost[n], used[n]);
    return result >= big ? -1 : result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    cin >> n >> k >> m;
    vector<int> fee(n);
    for (int& x : fee) cin >> x;
    cout << cheapestDrive(fee, k, m) << '\n';
    return 0;
}
