#include <bits/stdc++.h>
using namespace std;

// a[i] == b[i] compares 2 ints by value. An unordered_set of the final chart answers
// "is a[i] anywhere in b?" in O(1) on average, so the whole job is O(n).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int& v : a) cin >> v;
    for (int& v : b) cin >> v;
    unordered_set<int> inb;
    inb.reserve(2 * n + 1);
    for (int v : b) inb.insert(v);                                             // viz: build
    long long same = 0, found = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] == b[i]) {
            same++;                                                            // viz: same
        }
        if (inb.count(a[i])) {
            found++;                                                           // viz: found
        }
    }
    cout << same << ' ' << found << '\n';
    return 0;
}
