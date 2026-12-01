#include <bits/stdc++.h>
using namespace std;

// Bug: plays the days one by one. Each day it skips a child with the most stars and
// gives 1 star to everyone else. The answer is right, but the number of days can reach
// about 8 * 10^13, and every day costs O(n) work.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long days = 0;
    while (true) {
        int top = 0;
        bool equal = true;
        for (int i = 1; i < n; i++) {
            if (a[i] != a[0]) equal = false;
            if (a[i] > a[top]) top = i;
        }
        if (equal) break;
        for (int i = 0; i < n; i++)
            if (i != top) a[i]++;
        days++;
    }
    cout << days << " " << a[0] << "\n";
    return 0;
}
