#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for each position that does not hold its token number, it scans the rest
// of the queue to find that token and swaps it in. That is O(n^2): when every token sits at the far
// end (2 3 4 ... n 1), each scan walks to the end, about n^2 / 2 = 10^10 steps for n = 1.4 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n);
    for (int i = 0; i < n; i++) cin >> p[i];
    long long swaps = 0;
    for (int i = 0; i < n; i++) {
        if (p[i] != i + 1) {
            int j = i + 1;
            while (p[j] != i + 1) j++;
            int t = p[i];
            p[i] = p[j];
            p[j] = t;
            swaps++;
        }
    }
    cout << swaps << "\n";
    return 0;
}
