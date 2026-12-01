#include <bits/stdc++.h>
using namespace std;

// Reverse the boxes a[left..right] in place with two pointers.
void reverseRange(vector<int>& a, int left, int right) {
    while (left < right) {
        swap(a[left], a[right]);  // viz: swap
        left++;
        right--;
    }
}

// Reverse every block of k boxes. The last block may be shorter; it is reversed too.
void reverseBlocks(vector<int>& a, int k) {
    int n = a.size();
    for (int start = 0; start < n; start += k) {
        int end = min(start + k, n) - 1;  // viz: block
        reverseRange(a, start, end);
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    reverseBlocks(a, k);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
