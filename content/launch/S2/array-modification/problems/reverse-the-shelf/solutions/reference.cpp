#include <bits/stdc++.h>
using namespace std;

// Reverse a in place: swap the two ends, then walk both indexes inwards.
void reverseShelf(vector<int>& a) {
    int left = 0;
    int right = (int)a.size() - 1;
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
        out += '\n';  // viz: print
    }
    cout << out;
    return 0;
}
