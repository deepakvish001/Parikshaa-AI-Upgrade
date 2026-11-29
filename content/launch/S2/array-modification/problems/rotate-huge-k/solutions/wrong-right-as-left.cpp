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

// Wrong: reduces k and uses the three reversals, but never looks at d. A right turn by s is
// a left turn by n - s, not by s, so every R wheel is turned the wrong way.
void rotateHuge(vector<int>& a, long long k, char d) {
    int n = a.size();
    int s = (int)(k % n);
    reverseRange(a, 0, s - 1);
    reverseRange(a, s, n - 1);
    reverseRange(a, 0, n - 1);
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
