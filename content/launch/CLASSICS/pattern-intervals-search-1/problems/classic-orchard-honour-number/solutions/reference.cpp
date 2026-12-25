#include <bits/stdc++.h>
using namespace std;

// baskets is sorted from small to large. Return the honour number h.
int hIndex(int n, const vector<int>& baskets) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;  // viz: probe
        if (baskets[mid] >= n - mid) high = mid;
        else low = mid + 1;
    }
    return n - low;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> baskets(n);
    for (int& x : baskets) cin >> x;
    cout << hIndex(n, baskets) << '\n';
    return 0;
}
