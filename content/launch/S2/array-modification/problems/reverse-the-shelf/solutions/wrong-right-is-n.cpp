#include <bits/stdc++.h>
using namespace std;

// Wrong: starts right at n instead of n - 1. The first swap reads and writes a[n], a box that
// does not exist (undefined behaviour), and every later swap pairs the wrong boxes.
void reverseShelf(vector<int>& a) {
    int left = 0;
    int right = (int)a.size();
    while (left < right) {
        int tmp = a[left];
        a[left] = a[right];
        a[right] = tmp;
        left++;
        right--;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        reverseShelf(a);
        for (int i = 0; i < n; i++) {
            if (i > 0) out += ' ';
            out += to_string(a[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
