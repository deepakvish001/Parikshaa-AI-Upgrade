#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int best = 0;         // TODO: the largest a[i] & a[j] over pairs i < j
    long long pairs = 0;  // TODO: how many pairs reach it
    cout << best << " " << pairs << "\n";
    return 0;
}
