#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every seat k from 1 to n it scans the chart to see whether k is listed.
// That is about n^2 / 2 = 10^10 comparisons for n = 1.4 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> b(n - 2);
    for (int i = 0; i < n - 2; i++) cin >> b[i];
    vector<int> lost;
    for (int k = 1; k <= n; k++) {
        bool listed = false;
        for (int j = 0; j < n - 2; j++) {
            if (b[j] == k) {
                listed = true;
                break;
            }
        }
        if (!listed) lost.push_back(k);
    }
    cout << lost[0] << ' ' << lost[1] << '\n';
    return 0;
}
