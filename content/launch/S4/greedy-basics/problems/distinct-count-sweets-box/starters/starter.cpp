#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> c(n);
    for (int i = 0; i < n; i++) cin >> c[i];
    long long removed = 0;
    // TODO: the fewest sweets to take out so that no 2 kinds left have the same count
    cout << removed << "\n";
    return 0;
}
