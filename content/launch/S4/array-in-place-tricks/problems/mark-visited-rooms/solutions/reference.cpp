#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // a[r] is the note in room r (1-based; a[0] is unused). Every note is in 1..n, so it is
    // positive, and its sign is free to use as the "visited" mark.
    vector<int> a(n + 1, 0);
    for (int r = 1; r <= n; r++) cin >> a[r];
    int r = 1;
    int count = 0;
    while (a[r] > 0) {  // a positive note: room r is new
        int cur = r;
        a[cur] = -a[cur];  // mark room cur as visited
        count++;
        r = abs(a[cur]);  // viz: walk
        // the note is negative now, so read it with abs
    }
    int found = r;  // viz: stop
    cout << count << " " << found << "\n";
    return 0;
}
