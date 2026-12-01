#include <bits/stdc++.h>
using namespace std;

// Bug: sorts and expects 1, 2, 3, ... with no repeats. A repeated roll breaks the walk early:
// for slips 2 2 3 1 1 it prints 2 instead of 4.
int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    sort(a.begin(), a.end());
    int expect = 1;
    for (int x : a) {
        if (x == expect) expect++;
        else break;
    }
    cout << expect << "\n";
    return 0;
}
