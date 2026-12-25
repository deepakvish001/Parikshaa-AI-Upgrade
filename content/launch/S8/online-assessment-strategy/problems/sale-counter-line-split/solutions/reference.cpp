#include <bits/stdc++.h>
using namespace std;

// Return the smallest finish time, or -1.
long long finishTime(const vector<int>& t, int k, int m) {
    long long n = t.size();
    if ((long long)k * m < n) return -1;
    long long low = 0, high = 0;
    for (int x : t) {
        low = max<long long>(low, x);
        high += x;
    }
    while (low < high) {
        long long mid = (low + high) / 2;
        long long load = 0;
        int used = 1, people = 0;
        for (int x : t) {
            if (load + x > mid || people == m) {
                used++;
                load = 0;
                people = 0;
            }
            load += x;
            people++;
        }
        if (used <= k) high = mid;  // viz: try
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    cin >> n >> k >> m;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    cout << finishTime(t, k, m) << '\n';
    return 0;
}
