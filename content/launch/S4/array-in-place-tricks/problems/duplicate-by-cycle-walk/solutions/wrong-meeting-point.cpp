#include <bits/stdc++.h>
using namespace std;

// Bug: stops after phase 1 and prints the number where the slow and the fast walker meet.
// That number is somewhere inside the loop, not where the loop starts, so it is usually not
// the duplicate.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1);
    for (int i = 0; i <= n; i++) cin >> a[i];
    int slow = a[0];
    int fast = a[a[0]];
    while (slow != fast) {
        slow = a[slow];
        fast = a[a[fast]];
    }
    cout << fast << '\n';
    return 0;
}
