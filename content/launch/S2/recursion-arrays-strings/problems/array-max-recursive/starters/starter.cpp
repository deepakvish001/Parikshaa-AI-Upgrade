#include <bits/stdc++.h>
using namespace std;

// Return the index of the largest value in a[i ..], the first one on a tie. Use recursion (no loop).
// Base case: i == n - 1, only a[i] is left. Recursive case: compare a[i] with the best of a[i + 1 ..].
int bestIndexFrom(const vector<long long>& a, int i) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    int idx = bestIndexFrom(a, 0);
    cout << a[idx] << ' ' << idx << '\n';
    return 0;
}
