#include <bits/stdc++.h>
using namespace std;

long long side(long long v, long long length) {
    if (v > length) return length * (2 * v - 1 - length) / 2;
    return v * (v - 1) / 2 + length - (v - 1);
}

// Return the largest number of laddoos plate k can have.
int mostLaddoos(int n, int k, int s) {
    long long lo = 1, hi = s;
    while (lo < hi) {
        long long mid = (lo + hi + 1) / 2;
        int total = (int)(mid + side(mid, k - 1) + side(mid, n - k));
        if (total <= s) lo = mid;  // viz: try
        else hi = mid - 1;
    }
    return (int)lo;
}

int main() {
    int n, k, s;
    cin >> n >> k >> s;
    cout << mostLaddoos(n, k, s) << '\n';
    return 0;
}
