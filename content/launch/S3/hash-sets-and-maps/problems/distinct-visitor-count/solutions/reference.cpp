#include <bits/stdc++.h>
using namespace std;

// An unordered_set keeps each id once. count(v) only reads; insert(v) adds v if it is new.
// The set's size at the end is the number of different ids.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_set<int> seen;
    seen.reserve(2 * n);
    int repeats = 0;
    for (int i = 1; i <= n; i++) {
        int v;
        cin >> v;
        if (seen.count(v)) {
            repeats++;                                                         // viz: again
        } else {
            seen.insert(v);                                                    // viz: new
        }
    }
    size_t answer = seen.size();                                               // viz: answer
    cout << answer << '\n';
    return 0;
}
