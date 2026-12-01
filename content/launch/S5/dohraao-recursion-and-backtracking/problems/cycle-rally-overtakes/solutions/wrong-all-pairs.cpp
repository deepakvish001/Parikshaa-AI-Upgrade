#include <bits/stdc++.h>
using namespace std;

// Too slow: checks every pair of riders. It is correct, but n = 10^5 riders make
// about 5 * 10^9 pairs, far too many for the time limit.
int main() {
    int n;
    long long g, dist;
    cin >> n >> g >> dist;
    vector<long long> f(n);
    for (int k = 0; k < n; k++) {
        long long p;
        cin >> p;
        f[k] = k * g + dist * p;
    }
    long long count = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (f[i] > f[j]) count++;
    cout << count << '\n';
    return 0;
}
