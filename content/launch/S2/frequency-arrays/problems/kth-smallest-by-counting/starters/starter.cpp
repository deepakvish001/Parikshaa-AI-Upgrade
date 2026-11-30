#include <bits/stdc++.h>
using namespace std;

// For every k in ks, find the k-th smallest value of a, counting repeats,
// and return the answers in the order of the queries.
vector<int> kthSmallestValues(const vector<int>& a, const vector<int>& ks) {
    vector<int> answers(ks.size(), 0);
    // TODO: your code here
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), ks(q);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < q; j++) cin >> ks[j];
    vector<int> answers = kthSmallestValues(a, ks);
    for (int x : answers) cout << x << '\n';
    return 0;
}
