#include <bits/stdc++.h>
using namespace std;

// Correct but slow: biggest count first, take away 1 sweet at a time until the count is not used yet
// (or is 0). The number of single steps is the answer itself, up to about 7 * 10^9 in the tests.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> c(n);
    for (int i = 0; i < n; i++) cin >> c[i];
    sort(c.begin(), c.end(), greater<long long>());
    unordered_set<long long> used;
    long long removed = 0;
    for (int i = 0; i < n; i++) {
        long long x = c[i];
        while (x > 0 && used.count(x)) {
            x--;
            removed++;
        }
        if (x > 0) used.insert(x);
    }
    cout << removed << "\n";
    return 0;
}
