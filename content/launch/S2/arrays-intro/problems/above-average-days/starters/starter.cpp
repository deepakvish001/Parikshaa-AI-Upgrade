#include <bits/stdc++.h>
using namespace std;

// Return how many days have a value at or above the average of all days.
// Tip: the total can pass 2^31 - 1, so keep it in long long, and avoid decimals:
// a[i] >= total / n is the same as a[i] * n >= total.
int countAtOrAbove(const vector<int>& a) {
    // TODO: your code here
    return 0;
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
