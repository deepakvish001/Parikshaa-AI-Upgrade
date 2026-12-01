#include <bits/stdc++.h>
using namespace std;

// Return the maximum of every window of k elements: a[0..k-1], a[1..k], ...
// Use a deque<int> of indices whose values fall from front to back.
vector<int> windowMax(const vector<int>& a, int k) {
    vector<int> res;
    // TODO: your code here
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<int> res = windowMax(a, k);
    for (size_t i = 0; i < res.size(); i++) cout << (i ? " " : "") << res[i];
    cout << "\n";
}
