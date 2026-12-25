#include <bits/stdc++.h>
using namespace std;

// Return the largest number of packs.
long long mostPacks(long long k, const vector<long long>& stock) {
    long long total = 0;
    for (long long s : stock) total += s;
    long long low = total / k, high = total / k;
    while (low < high) {
        long long mid = (low + high + 1) / 2;
        long long usable = 0;
        for (long long s : stock) usable += std::min(s, mid);
        if (usable >= mid * k) {  // viz: try
            low = mid;
        } else {
            high = mid - 1;
        }
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> stock(n);
    for (auto& s : stock) cin >> s;
    cout << mostPacks(k, stock) << '\n';
    return 0;
}
