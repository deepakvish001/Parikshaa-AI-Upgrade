#include <bits/stdc++.h>
using namespace std;

// Return the k-th smallest of the shorter-way distances between all pairs of doors.
int kthWalk(int n, int L, long long k, const vector<int>& a) {
    vector<long long> doors(a.begin(), a.end());
    sort(doors.begin(), doors.end());
    for (int i = 0; i < n; i++) doors.push_back(doors[i] + L);
    int low = 0, high = L / 2;
    while (low < high) {
        int mid = low + (high - low) / 2;
        long long pairs = 0;
        for (int i = 0, j = 0; i < n; i++) {
            if (j <= i) j = i + 1;
            for (int t = i + 1; t < i + n; t++) {
                if (doors[t] <= doors[i] + mid) pairs++;
            }
        }
        if (pairs >= k) high = mid;  // viz: half
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    long long k;
    cin >> n >> L >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << kthWalk(n, L, k, a) << '\n';
    return 0;
}
