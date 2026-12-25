#include <bits/stdc++.h>
using namespace std;

// Return the fewest hours until at least n people know.
long long hoursToTell(long long n, long long s, long long k) {
    long long known = s, hours = 0;
    while (known < n && known < k) {
        known *= 2;  // viz: double
        hours++;
    }
    if (known < n) {
        int rest = (int)(n - known);
        hours += (rest + k - 1) / k;
    }
    return hours;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, s, k;
        cin >> n >> s >> k;
        cout << hoursToTell(n, s, k) << '\n';
    }
    return 0;
}
