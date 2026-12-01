#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n);   // h[0..n-1]: column 1 is h[0]
    for (auto& x : h) cin >> x;
    long long water = 0;
    // TODO: add up the water that stands above every column
    cout << water << '\n';
    return 0;
}
