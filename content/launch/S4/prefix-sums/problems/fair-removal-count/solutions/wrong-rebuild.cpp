#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    int count = 0;
    // Correct but too slow: really removes each box and adds up the rest, O(n) per box, O(n^2) in all.
    for (int i = 0; i < n; i++) {
        vector<long long> rest = w;
        rest.erase(rest.begin() + i);
        long long sideOdd = 0, sideEven = 0;
        for (int j = 0; j < (int)rest.size(); j++) {
            if (j % 2 == 0) sideOdd += rest[j];
            else sideEven += rest[j];
        }
        if (sideOdd == sideEven) count++;
    }
    cout << count << '\n';
    return 0;
}
