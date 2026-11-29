#include <bits/stdc++.h>
using namespace std;

// Reverse boxes lo to hi of a in place, with two indexes walking inwards.
void reverseRange(vector<int>& a, int lo, int hi) {
    while (lo < hi) {
        int tmp = a[lo];
        a[lo] = a[hi];
        a[hi] = tmp;
        lo++;
        hi--;
    }
}

// Turn a by k steps to the left (d = 'L') or to the right (d = 'R'), in place.
void rotateHuge(vector<int>& a, long long k, char d) {
    int n = a.size();
    int s = (int)(k % n);  // viz: reduce
    if (d == 'R') {
        s = (n - s) % n;  // viz: flip
    }
    reverseRange(a, 0, s - 1);  // viz: first
    reverseRange(a, s, n - 1);  // viz: second
    reverseRange(a, 0, n - 1);  // viz: whole
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long k;
        char d;
        cin >> n >> k >> d;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        rotateHuge(a, k, d);
        for (int i = 0; i < n; i++) {
            if (i > 0) out += ' ';
            out += to_string(a[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
