#include <bits/stdc++.h>
using namespace std;

// Count the days, from day 2 on, that are strictly warmer than the day before.
int countRisingDays(const vector<int>& a) {
    int n = a.size();
    int count = 0;
    for (int i = 1; i < n; i++) {
        if (a[i] > a[i - 1]) {  // viz: compare
            count++;  // viz: rise
        }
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
    cout << countRisingDays(a) << '\n';
    return 0;
}
