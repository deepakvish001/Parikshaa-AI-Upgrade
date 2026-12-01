#include <bits/stdc++.h>
using namespace std;

// The contest template: fast I/O, 1 call per question, all answers joined in 1 string.
// n reaches 2^63 - 1: keep it in long long, and watch every sum and product you form.
long long side(long long n, int e) {
    // TODO: return the largest x with x^e <= n
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n;
        int e;
        cin >> n >> e;
        out += to_string(side(n, e));
        out += '\n';
    }
    cout << out;
    return 0;
}
