#include <bits/stdc++.h>
using namespace std;

// Mistake: prints n minus the number of different songs, the fewest removals if any song could be
// taken out. Here only songs at the front may go, so a clash at the end can force many more out.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        set<long long> diff;
        for (int i = 0; i < n; i++) {
            long long x;
            cin >> x;
            diff.insert(x);
        }
        cout << n - (int)diff.size() << "\n";
    }
    return 0;
}
