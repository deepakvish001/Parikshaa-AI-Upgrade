#include <bits/stdc++.h>
using namespace std;

// Wrong: the base case is i == n - 1 and returns 0, so the last value a[n - 1] is never added.
long long sumFrom(const vector<long long>& a, int i) {
    if (i == (int)a.size() - 1) return 0;
    return a[i] + sumFrom(a, i + 1);
}

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << sumFrom(a, 0) << '\n';
    return 0;
}
