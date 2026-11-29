#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> cnt(11, 0);            // marks are 0..10, so 11 boxes: cnt[m] = how many got m
    for (int i = 0; i < n; i++) {
        int m;
        cin >> m;
        cnt[m]++;
    }
    for (int m = 0; m <= 10; m++)
        if (cnt[m] > 0) cout << m << ": " << cnt[m] << '\n';
    return 0;
}
