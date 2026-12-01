#include <bits/stdc++.h>
using namespace std;

// a[1..n+1] holds roll numbers in 1..n. Read slip i as an arrow i -> a[i].
// No slip holds n + 1, so slip n + 1 is never pointed to: start there.
int findRepeat(const vector<int>& a, int n) {
    int slow = n + 1;
    int fast = n + 1;
    // Phase 1: slow follows 1 arrow, fast follows 2, until they stand on the same slip.
    while (true) {
        slow = a[slow];
        fast = a[a[fast]];  // viz: move
        if (slow == fast) break;
    }
    // Phase 2: slow goes back to slip n + 1; both follow 1 arrow. They meet where the loop begins.
    slow = n + 1;
    while (slow != fast) {
        slow = a[slow];
        fast = a[fast];  // viz: walk
    }
    // The loop begins at a slip number that two different slips point to: the repeated roll number.
    return slow;  // viz: found
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n + 2, 0);
        for (int i = 1; i <= n + 1; i++) cin >> a[i];
        out += to_string(findRepeat(a, n)) + "\n";
    }
    cout << out;
    return 0;
}
