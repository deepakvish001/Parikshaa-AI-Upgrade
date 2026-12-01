#include <bits/stdc++.h>
using namespace std;

long long treeSize[86];

// Wrong: it goes right when k - 1 >= treeSize[n - 1], but k - 1 == treeSize[n - 1] is the
// LAST call of the left subtree, not a call of the right one. Then it reaches the right
// child with k = 0 and slides down to a wrong leaf.
int kthCall(int n, long long k) {
    if (n < 2 || k == 1) return n;
    long long left = treeSize[n - 1];
    if (k - 1 < left) return kthCall(n - 1, k - 1);
    return kthCall(n - 2, k - 1 - left);
}

int main() {
    treeSize[0] = 1;
    treeSize[1] = 1;
    for (int m = 2; m <= 85; m++) treeSize[m] = 1 + treeSize[m - 1] + treeSize[m - 2];
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long k;
        cin >> n >> k;
        cout << kthCall(n, k) << '\n';
    }
    return 0;
}
