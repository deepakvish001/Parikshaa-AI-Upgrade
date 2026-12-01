#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);   // jar types, each 1, 2 or 3
    for (int i = 0; i < n; i++) cin >> a[i];
    int swaps = 0;
    // TODO: the fewest swaps that put all 1s first, then all 2s, then all 3s
    cout << swaps << "\n";
    return 0;
}
