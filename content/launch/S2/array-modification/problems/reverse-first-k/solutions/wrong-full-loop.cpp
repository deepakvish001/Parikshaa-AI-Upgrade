#include <bits/stdc++.h>
using namespace std;

// Wrong: swaps a[i] with a[k - 1 - i] for EVERY i from 0 to k - 1. The first half of the loop
// reverses the first k boxes and the second half swaps every pair back, so nothing changes.
void reverseFirstK(vector<int>& a, int k) {
    for (int i = 0; i < k; i++) {
        int tmp = a[i];
        a[i] = a[k - 1 - i];
        a[k - 1 - i] = tmp;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    reverseFirstK(a, k);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
