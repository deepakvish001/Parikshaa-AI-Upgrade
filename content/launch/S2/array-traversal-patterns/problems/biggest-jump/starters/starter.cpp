#include <bits/stdc++.h>
using namespace std;

// Return the biggest jump between two neighbours: the size of a[i] - a[i - 1], up or down.
// Think about how big one jump can get.
long long biggestJump(const vector<long long>& a) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << biggestJump(a) << '\n';
    return 0;
}
