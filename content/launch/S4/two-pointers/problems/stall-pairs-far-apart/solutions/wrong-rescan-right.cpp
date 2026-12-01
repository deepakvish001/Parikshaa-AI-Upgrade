#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: the same greedy, but every small stall scans the right half again from its
// start for the first free stall far enough away, instead of keeping a pointer that only moves
// forward. With 10^5 small stalls and 10^5 large ones that is up to 10^10 checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> x(n);
    for (auto &v : x) cin >> v;
    sort(x.begin(), x.end());
    int h = n / 2;
    vector<char> used(n, 0);
    int count = 0;
    for (int i = 0; i < h; i++) {
        for (int j = n - h; j < n; j++) {
            if (!used[j] && x[j] - x[i] >= d) {
                used[j] = 1;
                count++;
                break;
            }
        }
    }
    cout << count << "\n";
    return 0;
}
