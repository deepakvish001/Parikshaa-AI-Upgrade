#include <bits/stdc++.h>
using namespace std;

// Wrong greedy: from stone i, jump to the stone in reach with the biggest a[j] (the first one on a tie).
// It should compare j + a[j], how far that stone throws, not a[j] alone: on a tie the later stone reaches 1 further.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long i = 0, jumps = 0;
    while (i < n - 1) {
        if (i + a[i] >= n - 1) {
            jumps++;
            break;
        }
        if (a[i] == 0) {
            cout << -1 << '\n';
            return 0;
        }
        long long best = i + 1;
        for (long long j = i + 1; j <= i + a[i]; j++)
            if (a[j] > a[best]) best = j;
        i = best;
        jumps++;
    }
    cout << jumps << '\n';
    return 0;
}
