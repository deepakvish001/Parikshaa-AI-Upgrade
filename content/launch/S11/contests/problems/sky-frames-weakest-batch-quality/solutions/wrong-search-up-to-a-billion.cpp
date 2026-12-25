#include <bits/stdc++.h>
using namespace std;

// Return the largest possible smallest quality.
long long bestWorstQuality(int k, const vector<int>& a) {
    long long low = 0, high = min(accumulate(a.begin(), a.end(), 0LL) / k, 1000000000LL);
    while (low < high) {
        long long target = (low + high + 1) / 2, total = 0, peak = 0;
        int batches = 0;
        for (int x : a) {
            total += x;
            peak = max<long long>(peak, x);
            if (total - peak >= target) {
                batches++;
                total = peak = 0;
            }
        }
        if (batches >= k)  // viz: test
            low = target;
        else
            high = target - 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << bestWorstQuality(k, a) << '\n';
    return 0;
}
