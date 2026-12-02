#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        int n, k;
        cin >> n >> k;
        // Correct but slow: trial-divide every x from 1 to n again for every question
        int total = 0;
        for (int x = 1; x <= n; x++) {
            int y = x, distinct = 0;
            for (int d = 2; d * d <= y; d++) {
                if (y % d == 0) {
                    distinct++;
                    while (y % d == 0) y /= d;
                }
            }
            if (y > 1) distinct++;
            if (distinct == k) total++;
        }
        cout << total << '\n';
    }
    return 0;
}
