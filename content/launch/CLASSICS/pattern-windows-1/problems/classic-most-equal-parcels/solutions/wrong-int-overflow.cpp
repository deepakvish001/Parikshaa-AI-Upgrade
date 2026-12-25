#include <bits/stdc++.h>
using namespace std;

// Return the largest number of parcels that can have the same weight.
int mostEqual(vector<int> w, long long k) {
    sort(w.begin(), w.end());
    int left = 0, best = 0;
    long long total = 0;
    for (int right = 0; right < (int)w.size(); right++) {
        total = (int)(total + w[right]);
        while ((int)((long long)w[right] * (right - left + 1) - total) > k) {
            total -= w[left];
            left++;
        }
        best = max(best, right - left + 1);  // viz: grow
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << mostEqual(w, k) << '\n';
    return 0;
}
