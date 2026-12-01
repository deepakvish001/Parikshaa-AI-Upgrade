#include <bits/stdc++.h>
using namespace std;

const int MAX_N = 85;

// treeSize[m] = how many calls walk(m) makes, itself included.
// treeSize[85] is about 8.4 * 10^17: it needs long long (it passes 2^31 from m = 44).
long long treeSize[MAX_N + 1];

int kthCall(int n, long long k) {
    // Call number 1 of walk(n) is walk(n) itself.
    if (k == 1) return n;  // viz: found
    // Skip the root. Now k - 1 counts calls inside the two children.
    long long left = treeSize[n - 1];
    int res;
    if (k - 1 <= left) {
        // Leap of faith: the answer is call number k - 1 of walk(n - 1).
        res = kthCall(n - 1, k - 1);  // viz: left
    } else {
        // The whole left subtree comes first; count past it into walk(n - 2).
        res = kthCall(n - 2, k - 1 - left);  // viz: right
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    treeSize[0] = 1;
    treeSize[1] = 1;
    for (int m = 2; m <= MAX_N; m++) treeSize[m] = 1 + treeSize[m - 1] + treeSize[m - 2];
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long k;
        cin >> n >> k;
        out += to_string(kthCall(n, k));
        out += '\n';
    }
    cout << out;
    return 0;
}
