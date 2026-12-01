#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    // The set answers "is room r taken by anyone?" in O(1) on average.
    // Rooms are at most 10^9, so x + 1 is at most 10^9 + 1 and fits in an int.
    unordered_set<int> have;
    have.reserve(2 * n);
    for (int v : a) have.insert(v);
    int count = 0, alone = 0;  // alone: students whose next room is empty
    // Loop over the list, not the set: every student counts, so repeated rooms count again.
    for (int i = 0; i < n; i++) {
        int x = a[i];
        if (have.count(x + 1)) {
            count++;  // viz: yes
        } else {
            alone++;  // viz: no
        }
    }
    cout << count << "\n";
    return 0;
}
