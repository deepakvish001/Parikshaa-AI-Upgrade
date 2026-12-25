#include <bits/stdc++.h>
using namespace std;

int firstTake(int n, const vector<int>& sizes) {
    vector<int> one(n + 1, 0), two(n + 1, 0);
    for (int r = 1; r <= n; r++) {
        for (int x : sizes) {
            if (x > r) break;
            int a = one[r - x], b = two[r - x];
            if (a == 0 || (b == 0 && a == x)) {
                if (one[r] == 0) one[r] = x;  // viz: win
                else { two[r] = x; break; }
            }
        }
    }
    return one[n];
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> sizes(m);
    for (int& x : sizes) cin >> x;
    cout << firstTake(n, sizes) << '\n';
    return 0;
}
