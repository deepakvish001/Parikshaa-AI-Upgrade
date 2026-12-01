#include <bits/stdc++.h>
using namespace std;

// Reverse a in place, using recursion (no loop). Let j = n - 1 - i.
// Base case: i >= j, nothing is left to swap. Otherwise swap a[i] and a[j], then call reverseFrom(a, i + 1).
void reverseFrom(vector<long long>& a, int i) {
    // TODO: your code here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    reverseFrom(a, 0);
    string out;
    for (int k = 0; k < n; k++) {
        if (k > 0) out += ' ';
        out += to_string(a[k]);
    }
    out += '\n';
    cout << out;
    return 0;
}
