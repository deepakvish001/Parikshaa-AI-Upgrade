#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Track two values: the largest, and the largest that is smaller than it.
    long long first = LLONG_MIN, second = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        if (a[i] > first) {
            second = first;   // the old largest moves down
            first = a[i];
        } else if (a[i] < first && a[i] > second) {
            second = a[i];
        }
    }
    if (second == LLONG_MIN) cout << "none\n";
    else cout << second << '\n';
    return 0;
}
