#include <bits/stdc++.h>
using namespace std;

// Return how many days, from day 2 on, are strictly warmer than the day before.
int countRisingDays(const vector<int>& a) {
    int n = a.size();
    int count = 0;
    // TODO: your code here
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
