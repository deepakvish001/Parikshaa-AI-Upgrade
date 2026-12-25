#include <bits/stdc++.h>
using namespace std;

long long squares(long long x) {
    int y = (int)x;
    int product = (int)((unsigned)y * (unsigned)(y + 1) * (unsigned)(2 * y + 1));
    return product / 6;
}

// Return {layers, left}: complete layers from side a, and ladoos left.
pair<long long, long long> ladooLayers(long long total, long long a) {
    long long before = squares(a - 1);
    long long low = 0, high = 200000;
    while (low < high) {
        long long mid = (low + high + 1) / 2;
        if (squares(a - 1 + mid) - before <= total) low = mid;
        else high = mid - 1;
    }
    long long left = total - (squares(a - 1 + low) - before);  // viz: fit
    return {low, left};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long total, a;
        cin >> total >> a;
        auto [layers, left] = ladooLayers(total, a);
        cout << layers << ' ' << left << '\n';
    }
    return 0;
}
