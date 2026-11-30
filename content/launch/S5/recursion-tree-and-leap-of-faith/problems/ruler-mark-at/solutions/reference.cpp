#include <bits/stdc++.h>
using namespace std;

int markAt(int k, long long p) {
    // R(k) = R(k - 1), k, R(k - 1). Its middle is at position 2^(k - 1).
    // 1LL: a plain 1 is an int, and 1 << 59 does not fit in an int.
    long long middle = 1LL << (k - 1);
    // Base case: p is the middle mark. For k = 1 the only position is the middle.
    if (p == middle) {
        int ans = k;  // viz: middle
        return ans;
    }
    // Leap of faith: markAt(k - 1, ...) is right for the smaller ruler.
    int ans;
    if (p < middle) {
        // The left copy of R(k - 1) starts at position 1: the same position.
        ans = markAt(k - 1, p);  // viz: left
    } else {
        // The right copy starts just after the middle: position p - middle in it.
        ans = markAt(k - 1, p - middle);  // viz: right
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int k;
        long long p;
        cin >> k >> p;
        out += to_string(markAt(k, p));
        out += '\n';
    }
    cout << out;
    return 0;
}
