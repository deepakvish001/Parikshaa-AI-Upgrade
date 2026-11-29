#include <bits/stdc++.h>
using namespace std;

// Bug: keeps each ticket in an int. The read is right (long long), but "int t = x" keeps only
// the low 32 bits. 7 and 7 + 2^32 then look like the same ticket, and 10^18 prints as a
// different number.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_set<int> seen;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        int t = x;
        if (seen.count(t)) {
            cout << t << '\n';
            return 0;
        }
        seen.insert(t);
    }
    cout << "NONE\n";
    return 0;
}
