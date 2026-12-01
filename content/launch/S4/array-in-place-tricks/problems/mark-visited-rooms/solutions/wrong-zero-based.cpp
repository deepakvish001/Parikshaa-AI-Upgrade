#include <bits/stdc++.h>
using namespace std;

// Mistake: stores the notes 0-based (room r at a[r - 1]) and starts at index 0, which is room 1,
// but then follows a note as an index without subtracting 1. It walks to the wrong rooms, and a
// note equal to n reads a[n], past the end of the vector (undefined behaviour).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    int r = 0, count = 0;
    while (a[r] > 0) {
        a[r] = -a[r];
        count++;
        r = abs(a[r]);
    }
    cout << count << " " << r + 1 << "\n";
    return 0;
}
