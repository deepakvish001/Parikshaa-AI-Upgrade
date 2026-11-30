#include <bits/stdc++.h>
using namespace std;

// Box i pairs with box n - 1 - i. There are n / 2 pairs; if n is odd, box n / 2 is left alone.
void printPairs(const vector<int>& a) {
    int n = a.size();
    int m = n / 2;
    for (int i = 0; i < m; i++) {
        int j = n - 1 - i;
        cout << a[i] << ' ' << a[j] << '\n';  // viz: pair
    }
    if (n % 2 == 1) {
        cout << a[m] << '\n';  // viz: middle
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    printPairs(a);
    return 0;
}
