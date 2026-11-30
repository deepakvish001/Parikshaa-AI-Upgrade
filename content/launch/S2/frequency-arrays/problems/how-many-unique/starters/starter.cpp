#include <bits/stdc++.h>
using namespace std;

struct UniqueCounts {
    int distinct;
    int once;
};

// Return how many different values are in a, and how many values appear exactly once.
UniqueCounts uniqueCounts(const vector<int>& a) {
    // TODO: your code here
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    UniqueCounts r = uniqueCounts(a);
    cout << r.distinct << ' ' << r.once << '\n';
    return 0;
}
