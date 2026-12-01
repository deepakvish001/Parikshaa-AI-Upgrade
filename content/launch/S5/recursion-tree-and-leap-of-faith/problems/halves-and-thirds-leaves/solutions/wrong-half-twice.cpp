#include <bits/stdc++.h>
using namespace std;

// Wrong: both children use n / 2 (a copy-paste of the first call), so the tree is a full
// binary tree with 2^(floor(log2 n)) leaves instead of the halves-and-thirds tree.
int countLeaves(int n) {
    if (n <= 1) return 1;
    return countLeaves(n / 2) + countLeaves(n / 2);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        out += to_string(countLeaves(n));
        out += '\n';
    }
    cout << out;
    return 0;
}
