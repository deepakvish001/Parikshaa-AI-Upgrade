#include <bits/stdc++.h>
using namespace std;

// grain[i] is the sack of house i. Return the smallest possible heaviest sack.
int smallestLimit(int n, int k, const vector<int>& grain) {
    int low = *min_element(grain.begin(), grain.end());
    int high = *max_element(grain.begin(), grain.end());
    while (low < high) {
        int mid = (low + high) / 2;
        int taken = 0;
        for (int i = 0; i < n; i++) {
            if (grain[i] <= mid) { taken++; i++; }
        }
        if (taken >= k) high = mid;  // viz: probe
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> grain(n);
    for (int& x : grain) cin >> x;
    cout << smallestLimit(n, k, grain) << '\n';
    return 0;
}
