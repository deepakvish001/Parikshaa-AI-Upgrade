#include <bits/stdc++.h>
using namespace std;

long long minPressCost(const vector<long long>& w, int k) {
    int n = w.size();
    priority_queue<long long, vector<long long>, greater<long long>> heap(w.begin(), w.end());
    // Every press removes k - 1 lumps. Pad with empty lumps (weight 0) until the count minus 1
    // is a multiple of k - 1, so that every press can take exactly k lumps.
    int r = (n - 1) % (k - 1);
    if (r != 0) {
        for (int p = 0; p < k - 1 - r; p++) {
            heap.push(0);  // viz: pad
        }
    }
    long long total = 0;
    while (heap.size() > 1) {
        // Press the k lightest lumps together.
        long long press = 0;
        for (int t = 0; t < k; t++) {
            long long got = heap.top();
            heap.pop();
            press += got;  // viz: take
        }
        total += press;  // viz: press
        heap.push(press);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    cout << minPressCost(w, k) << '\n';
    return 0;
}
