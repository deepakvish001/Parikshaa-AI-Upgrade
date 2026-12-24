#include <bits/stdc++.h>
using namespace std;

// Count the members of the branch of k who teach nobody.
long long endMembers(long long n, long long k) {
    long long firstEnd = n / 2 + 1;
    long long low = k, high = k, total = 0;
    while (low <= n) {
        long long top = min(high, n);
        if (top >= firstEnd) total += top - max(low, firstEnd) + 1;
        low = 2 * low;
        high = 2 * high + 1;  // viz: row
    }
    return total;
}

int main() {
    long long n, k;
    cin >> n >> k;
    cout << endMembers(n, k) << '\n';
    return 0;
}
