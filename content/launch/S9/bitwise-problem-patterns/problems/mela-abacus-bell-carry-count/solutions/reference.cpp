#include <bits/stdc++.h>
using namespace std;

// a[i] is the value of bill i. Return the total number of carries over all pairs.
long long bellRings(int n, const vector<int>& a) {
    long long total = 0;
    int largest = *max_element(a.begin(), a.end());
    vector<int> low(n);
    for (int k = 1; (largest >> (k - 1)) > 0; k++) {
        int limit = 1 << k;
        for (int i = 0; i < n; i++) low[i] = a[i] & (limit - 1);
        sort(low.begin(), low.end());
        int left = 0, right = n - 1;
        long long pairs = 0;
        while (left < right) {
            if (low[left] >= limit - low[right]) {
                pairs += right - left;
                right--;
            } else {
                left++;
            }
        }
        total += pairs;  // viz: column
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << bellRings(n, a) << '\n';
    return 0;
}
