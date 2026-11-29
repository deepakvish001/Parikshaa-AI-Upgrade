#include <bits/stdc++.h>
using namespace std;

// Bug: stores the values as long long (8 bytes each) and grows the vector with push_back. When it grows
// from 2^22 to 2^23 slots, the old 32 MB block and the new 64 MB block are alive at the same time:
// about 96 MB, past the 64 MB limit, so the allocation fails (std::bad_alloc).
int main() {
    int n;
    long long x, A, C;
    cin >> n >> x >> A >> C;
    vector<long long> a;
    for (int i = 0; i < n; i++) {
        x = (A * x + C) % 1000000001LL;
        a.push_back(x);
    }
    long long total = 0;
    for (int i = 0; i < n; i++) total = (total + a[i] * a[n - 1 - i] % 1000000007LL) % 1000000007LL;
    cout << total << "\n";
    return 0;
}
