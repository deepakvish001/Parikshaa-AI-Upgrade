#include <bits/stdc++.h>
using namespace std;

// Return the number of stretches whose sum is below 0.
long long sinkingStretches(const vector<int>& change) {
    vector<long long> h(1, 0);
    for (int c : change) h.push_back(h.back() + c);
    h.erase(h.begin());
    int n = h.size();
    long long total = 0;
    vector<long long> merged(n);
    for (int width = 1; width < n; width *= 2) {
        for (int low = 0; low < n; low += 2 * width) {
            int mid = min(low + width, n), high = min(low + 2 * width, n);
            int i = low, j = mid, k = low;
            while (i < mid && j < high) {
                if (h[j] < h[i]) {
                    total += mid - i;  // viz: take
                    merged[k++] = h[j++];
                } else {
                    merged[k++] = h[i++];
                }
            }
            while (i < mid) merged[k++] = h[i++];
            while (j < high) merged[k++] = h[j++];
        }
        h = merged;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> change(n);
    for (int& x : change) cin >> x;
    cout << sinkingStretches(change) << '\n';
    return 0;
}
