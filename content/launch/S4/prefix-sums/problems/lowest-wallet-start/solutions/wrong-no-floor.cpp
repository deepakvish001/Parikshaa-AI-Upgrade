#include <bits/stdc++.h>
using namespace std;

// Mistake: starts low at the total after day 1 instead of at 0, the start. When every running
// total stays at 1 or more, 1 - low is 0 or negative, but S must be at least 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long pre = 0, low = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        pre += x;
        if (i == 0 || pre < low) low = pre;
    }
    cout << 1 - low << "\n";
    return 0;
}
