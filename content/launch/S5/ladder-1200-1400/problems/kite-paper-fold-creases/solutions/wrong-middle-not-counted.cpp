#include <bits/stdc++.h>
using namespace std;

// Wrong: for p == mid it returns only the V creases of the left half, 2^(n-2),
// and forgets to count the middle crease itself, which is a V.
long long crease(int n, long long p, char& letter) {
    if (n == 1) {
        letter = 'V';
        return 1;
    }
    long long mid = 1LL << (n - 1);
    if (p < mid) return crease(n - 1, p, letter);
    if (p == mid) {
        letter = 'V';
        return 1LL << (n - 2);
    }
    long long q = (1LL << n) - p;
    char c;
    long long sub = crease(n - 1, q, c);
    long long pre = sub - (c == 'V' ? 1 : 0);
    letter = (c == 'V') ? 'M' : 'V';
    return 1 + (p - mid) + pre;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        int n;
        long long p;
        cin >> n >> p;
        char letter;
        long long cnt = crease(n, p, letter);
        cout << letter << ' ' << cnt << '\n';
    }
    return 0;
}
