#include <bits/stdc++.h>
using namespace std;

// Reverse boxes 0 to k - 1 in place; boxes k to n - 1 do not move.
void reverseFirstK(vector<int>& a, int k) {
    int left = 0;
    int right = k - 1;  // viz: start
    while (left < right) {
        int tmp = a[left];
        a[left] = a[right];
        a[right] = tmp;  // viz: swap
        left++;
        right--;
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
    out += '\n';  // viz: print
    cout << out;
    return 0;
}
