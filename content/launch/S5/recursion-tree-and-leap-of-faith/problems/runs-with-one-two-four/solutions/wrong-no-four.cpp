#include <bits/stdc++.h>
using namespace std;

// Wrong: only the 1 and the 2 are tried, the 4 shot is forgotten. That counts orders
// of 1s and 2s only, so the answers are right for n <= 3 and too small from n = 4 on.
long long ways(int n) {
    if (n < 0) return 0;
    if (n == 0) return 1;
    return ways(n - 1) + ways(n - 2);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        cout << ways(n) << '\n';
    }
    return 0;
}
