#include <bits/stdc++.h>
using namespace std;

// One pass of the Dutch national flag partition on s, in place.
// Invariant while mid <= hi: s[0..lo-1] are R, s[lo..mid-1] are W, s[mid..hi] are not seen yet,
// s[hi+1..n-1] are B. A swap of a position with itself is skipped and not counted.
int flagSort(string& s) {
    int lo = 0, mid = 0, hi = (int)s.size() - 1;
    int swaps = 0;
    while (mid <= hi) {
        if (s[mid] == 'R') {
            if (lo != mid) {
                std::swap(s[lo], s[mid]);
                swaps++;
            }
            lo++;
            mid++;  // viz: red
        } else if (s[mid] == 'W') {
            mid++;  // viz: white
        } else {
            if (mid != hi) {
                std::swap(s[mid], s[hi]);
                swaps++;
            }
            hi--;  // viz: blue
            // mid does not move: the letter that came from hi has not been seen yet.
        }
    }
    return swaps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int swaps = flagSort(s);
    cout << s << "\n" << swaps << "\n";
    return 0;
}
