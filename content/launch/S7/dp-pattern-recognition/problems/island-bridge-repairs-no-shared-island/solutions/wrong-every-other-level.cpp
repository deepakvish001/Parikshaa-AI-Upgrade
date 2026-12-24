#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<array<long long, 3>> e(n - 1);
    for (auto& b : e) cin >> b[0] >> b[1] >> b[2];
    long long odd = 0, even = 0;
    for (int i = 0; i < n - 1; i++) (i % 2 ? odd : even) += e[i][2];
    cout << max(odd, even) << '\n';
}
