#include <bits/stdc++.h>
using namespace std;

// Bug: takes the middle of the list as it was typed in. The middle PLACE is only the median
// after a sort; in the first sample a[3] is 40, but the median is 62.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << a[n / 2] << '\n';
    return 0;
}
