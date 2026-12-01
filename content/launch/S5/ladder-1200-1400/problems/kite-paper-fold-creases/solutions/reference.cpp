#include <bits/stdc++.h>
using namespace std;

// The pattern after n folds has 2^n - 1 creases. Returns the number of V creases among the
// first p and writes the crease at position p into letter. Depth <= n <= 60.
long long crease(int n, long long p, char& letter) {
    if (n == 1) {
        letter = 'V';
        return 1;  // viz: base
    }
    long long mid = 1LL << (n - 1);  // the middle crease, always V
    if (p < mid) {
        // The left half is exactly the pattern after n - 1 folds.
        long long cnt = crease(n - 1, p, letter);
        return cnt;  // viz: left
    }
    if (p == mid) {
        letter = 'V';
        long long cnt = (1LL << (n - 2)) + 1;
        return cnt;  // viz: middle
    }
    // The right half mirrors the left half with V and M swapped: p mirrors q = 2^n - p.
    long long q = (1LL << n) - p;
    char c;
    long long sub = crease(n - 1, q, c);
    long long pre = sub - (c == 'V' ? 1 : 0);
    long long r = p - mid;
    letter = (c == 'V') ? 'M' : 'V';
    long long cnt = 1 + r + pre;
    return cnt;  // viz: right
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        int n;
        long long p;
        cin >> n >> p;
        char letter;
        long long cnt = crease(n, p, letter);
        out += letter;
        out += ' ';
        out += to_string(cnt);
        out += '\n';
    }
    cout << out;
    return 0;
}
