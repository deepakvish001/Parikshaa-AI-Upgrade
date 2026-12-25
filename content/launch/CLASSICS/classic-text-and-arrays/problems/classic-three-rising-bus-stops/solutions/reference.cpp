#include <bits/stdc++.h>
using namespace std;

// Return 1 if some i < j < k has count[i] < count[j] < count[k], else 0.
int risingTriple(const vector<int>& count) {
    int low = 1000000000, mid = 1000000000;
    for (int x : count) {
        if (x > mid) return 1;
        if (x <= low)
            low = x;  // viz: low
        else
            mid = x;  // viz: mid
    }
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << (risingTriple(a) ? "YES" : "NO") << '\n';
    return 0;
}
