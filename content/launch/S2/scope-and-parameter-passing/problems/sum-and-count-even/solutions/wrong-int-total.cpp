#include <bits/stdc++.h>
using namespace std;

// Wrong: keeps the total in an int. Three values of 10^9 already pass 2^31 - 1,
// so the sum overflows.
void stats(const vector<long long>& a, int& total, int& evens) {
    total = 0;
    evens = 0;
    for (long long x : a) {
        total += (int)x;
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
    int total = 0, evens = 0;
    stats(a, total, evens);
    cout << total << ' ' << evens << '\n';
    return 0;
}
