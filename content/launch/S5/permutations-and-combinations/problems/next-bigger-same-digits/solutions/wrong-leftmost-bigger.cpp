#include <bits/stdc++.h>
using namespace std;

// Wrong: finds the pivot correctly but swaps it with the FIRST bigger digit to its right
// instead of the smallest bigger one (the last bigger digit scanning from the right).
// 1432 becomes 4 + reversed(132) = 4231 instead of 2134.
bool nextPerm(string& d) {
    int p = (int)d.size() - 2;
    while (p >= 0 && d[p] >= d[p + 1]) p--;
    if (p < 0) return false;
    int q = p + 1;
    while (d[q] <= d[p]) q++;
    swap(d[p], d[q]);
    reverse(d.begin() + p + 1, d.end());
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string res;
    while (t--) {
        long long n;
        cin >> n;
        string d = to_string(n);
        res += nextPerm(d) ? d : string("-1");
        res += '\n';
    }
    cout << res;
    return 0;
}
