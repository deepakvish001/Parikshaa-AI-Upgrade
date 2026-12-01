#include <bits/stdc++.h>
using namespace std;

// Bug (speed): distance(seen.begin(), seen.lower_bound(v)). lower_bound is O(log n), but
// distance on set iterators steps 1 node at a time, so each line costs O(k). On rising values
// that is about 3.2 * 10^9 steps for 8 * 10^4 values.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    set<int> seen;
    string out;
    for (int i = 0; i < n; i++) {
        int v;
        cin >> v;
        out += to_string(distance(seen.begin(), seen.lower_bound(v)));
        out += i + 1 < n ? ' ' : '\n';
        seen.insert(v);
    }
    cout << out;
    return 0;
}
