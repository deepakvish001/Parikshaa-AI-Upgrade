#include <bits/stdc++.h>
using namespace std;

// Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
long long gcdOf(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

// Divide first, then multiply, so the middle value never passes the answer.
long long lcmOf(long long a, long long b) {
    return a / gcdOf(a, b) * b;
}

long long lcmOneTo(int n) {
    long long ans = 1;
    for (int i = 2; i <= n; i++) {
        ans = lcmOf(ans, i);  // viz: step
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
        int n;
        cin >> n;
        long long answer = lcmOneTo(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
