#include <bits/stdc++.h>
using namespace std;

// One box per song code from 0 to the largest code: top + 1 boxes. seen[x] = 1 once x was played.
int longestDistinctPrefix(const vector<int>& a) {
    int top = 0;
    for (int x : a)
        if (x > top) top = x;
    vector<int> seen(top + 1, 0);
    int n = a.size();
    for (int i = 0; i < n; i++) {
        int x = a[i];
        if (seen[x] == 1) {
            // a[i] was played before, so songs 0 .. i - 1 are the longest prefix: i songs.
            return i;  // viz: stop
        }
        seen[x] = 1;  // viz: mark
    }
    return n;  // no song repeats: the whole list
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << longestDistinctPrefix(a) << '\n';
    return 0;
}
