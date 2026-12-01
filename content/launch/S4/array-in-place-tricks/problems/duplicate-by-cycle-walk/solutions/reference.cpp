#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1);   // a[0..n], every value in 1..n
    for (int i = 0; i <= n; i++) cin >> a[i];
    // Read slot i as an arrow i -> a[i]. No arrow points to slot 0, so the walk from slot 0
    // runs into a loop, and the loop starts at the number that 2 arrows point to: the duplicate.
    int slow = a[0];
    int fast = a[a[0]];
    while (slow != fast) {   // phase 1: slow takes 1 step, fast takes 2, until they meet in the loop
        slow = a[slow];
        fast = a[a[fast]];   // viz: chase
    }
    slow = 0;   // viz: meet
    while (slow != fast) {   // phase 2: both take 1 step; they meet at the start of the loop
        slow = a[slow];
        fast = a[fast];   // viz: walk
    }
    cout << slow << '\n';   // viz: found
    return 0;
}
