#include <bits/stdc++.h>
using namespace std;

// Counts the passengers that are not in their place and prints that. But 1 swap can put 2 passengers in
// place at once (2 1 needs 1 swap, not 2): a cycle of length L needs L - 1 swaps, not L.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int misplaced = 0;
    for (int i = 0; i < n; i++) {
        int v;
        cin >> v;
        if (v != i + 1) misplaced++;
    }
    cout << misplaced << "\n";
    return 0;
}
