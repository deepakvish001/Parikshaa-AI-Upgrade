#include <bits/stdc++.h>
using namespace std;

// Wrong: total and evens have no &, so they are copies. The function fills its own
// copies, they are thrown away at the end of the call, and main still prints 0 0.
void stats(const vector<long long>& a, long long total, int evens) {
    total = 0;
    evens = 0;
    for (long long x : a) {
        total += x;
        if (x % 2 == 0) evens++;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long total = 0;
    int evens = 0;
    stats(a, total, evens);
    cout << total << ' ' << evens << '\n';
    return 0;
}
