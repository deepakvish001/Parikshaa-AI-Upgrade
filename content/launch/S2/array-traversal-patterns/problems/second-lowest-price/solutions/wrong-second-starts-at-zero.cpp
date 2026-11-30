#include <bits/stdc++.h>
using namespace std;

// Wrong: starts first at a[0] (fine) but second at 0. Every price is at least 1,
// so "x < second" is never true: second changes only when a new lowest price arrives,
// and when a[0] is the lowest price the function returns 0.
long long secondLowest(const vector<long long>& a) {
    long long first = a[0], second = 0;
    for (int i = 1; i < (int)a.size(); i++) {
        long long x = a[i];
        if (x < first) {
            second = first;
            first = x;
        } else if (x > first && x < second) {
            second = x;
        }
    }
    return second;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long answer = secondLowest(a);
    if (answer == -1) cout << "NONE\n";
    else cout << answer << '\n';
    return 0;
}
