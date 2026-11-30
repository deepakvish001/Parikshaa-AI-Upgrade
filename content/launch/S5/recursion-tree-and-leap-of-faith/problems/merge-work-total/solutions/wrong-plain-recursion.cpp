#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): the plain recursion, straight from the rule. It is correct, but it visits
// every pile of the tree: 2n - 1 calls for one n. For n = 10^17 that never finishes.
long long mergeWork(long long n) {
    if (n == 1) return 0;
    return n + mergeWork(n / 2) + mergeWork(n - n / 2);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << mergeWork(n) << '\n';
    }
    return 0;
}
