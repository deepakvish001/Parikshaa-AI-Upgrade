#include <bits/stdc++.h>
using namespace std;

// Wrong: swaps and counts on every R and every B, also when the two positions are the same
// (lo == mid or mid == hi). The string is right, but the statement says a swap of a position
// with itself is skipped and not counted.
int main() {
    int n;
    string s;
    cin >> n >> s;
    int lo = 0, mid = 0, hi = n - 1, swaps = 0;
    while (mid <= hi) {
        if (s[mid] == 'R') {
            std::swap(s[lo], s[mid]);
            swaps++;
            lo++;
            mid++;
        } else if (s[mid] == 'W') {
            mid++;
        } else {
            std::swap(s[mid], s[hi]);
            swaps++;
            hi--;
        }
    }
    cout << s << "\n" << swaps << "\n";
    return 0;
}
