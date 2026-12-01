#include <bits/stdc++.h>
using namespace std;

// Bug: "everyone must reach the top count", so it counts how many stars the others
// are missing compared to the maximum: n * high - total, final = high. But on a day
// the top child does not stay still forever; the right target is the minimum, seen
// from the other side (1 skip = 1 star taken from that child).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long total = 0, high = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        total += x;
        high = max(high, x);
    }
    long long days = (long long)n * high - total;
    cout << days << " " << high << "\n";
    return 0;
}
