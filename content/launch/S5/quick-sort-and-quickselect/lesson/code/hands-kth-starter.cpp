#include <bits/stdc++.h>
using namespace std;

vector<int> a;
mt19937 rng(12345);   // use rng() % m for a random index

// Return the k-th smallest value (k is 1-based). You may reorder a.
// Use a random pivot, a three-way split (< v, == v, > v), and keep only one side.
int kthSmallest(int k) {
    // TODO: your code here
    return a[k - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    a.resize(n);
    for (int& v : a) cin >> v;
    cout << kthSmallest(k) << "\n";
    return 0;
}
