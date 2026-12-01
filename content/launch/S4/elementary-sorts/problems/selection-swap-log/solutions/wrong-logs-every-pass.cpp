#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    int swaps = 0;
    for (int i = 1; i < n; i++) {
        int j = i;
        for (int k = i + 1; k <= n; k++)
            if (a[k] < a[j]) j = k;
        // BUG: no check for j == i, so a pass whose minimum is already in place logs "i i"
        swap(a[i], a[j]);
        swaps++;
        cout << i << " " << j << "\n";
    }
    cout << swaps << "\n";
    return 0;
}
