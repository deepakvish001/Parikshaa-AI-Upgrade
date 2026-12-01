#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n);   // p[i]: token of the passenger at position i + 1
    for (int i = 0; i < n; i++) cin >> p[i];
    int swaps = 0;
    // TODO: the fewest swaps that put every passenger in token order
    cout << swaps << "\n";
    return 0;
}
