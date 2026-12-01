#include <bits/stdc++.h>
using namespace std;

// Return the box (0-based index) of the highest temperature.
// If two days tie, return the first of them.
int hottestDay(const vector<int>& a) {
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
    cout << hottestDay(a) + 1 << '\n';
    return 0;
}
