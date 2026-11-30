#include <bits/stdc++.h>
using namespace std;

// Return how many entries x of a satisfy lo <= x <= hi.
int countInRange(const vector<int>& a, int lo, int hi) {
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
    int lo, hi;
    cin >> lo >> hi;
    cout << countInRange(a, lo, hi) << '\n';
    return 0;
}
