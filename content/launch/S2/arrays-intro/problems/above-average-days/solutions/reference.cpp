#include <bits/stdc++.h>
using namespace std;

// Loop 1 adds every day. Loop 2 compares each day with the average without dividing:
// a[i] >= total / n is the same as a[i] * n >= total, and it needs no decimals.
int countAtOrAbove(const vector<int>& a) {
    int n = a.size();
    long long total = 0;
    int count = 0;
    for (int i = 0; i < n; i++) {
        total += a[i];  // viz: add
    }
    for (int i = 0; i < n; i++) {
        if ((long long)a[i] * n >= total) count++;  // viz: check
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << countAtOrAbove(a) << '\n';
    return 0;
}
