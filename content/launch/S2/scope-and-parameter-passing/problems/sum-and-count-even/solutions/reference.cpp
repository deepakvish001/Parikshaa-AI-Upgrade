#include <bits/stdc++.h>
using namespace std;

// One pass gives both answers. total and evens are references:
// they are other names for the caller's variables, so main sees the results.
void stats(const vector<long long>& a, long long& total, int& evens) {
    total = 0;
    evens = 0;
    for (long long x : a) {
        total += x;  // viz: add
        if (x % 2 == 0) {
            evens++;  // viz: even
        }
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
