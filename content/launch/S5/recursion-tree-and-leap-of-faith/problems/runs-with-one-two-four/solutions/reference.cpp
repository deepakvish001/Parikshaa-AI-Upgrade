#include <bits/stdc++.h>
using namespace std;

long long ways(int n) {
    // Base case 1: the last shot went past the target, so this order is impossible.
    if (n < 0) return 0;  // viz: miss
    // Base case 2: exactly 0 runs left. Stopping here is one finished order.
    if (n == 0) return 1;  // viz: exact
    // Leap of faith: each call below already counts the orders for fewer runs.
    // The first ball is 1, 2 or 4; the rest of the innings is a smaller problem.
    long long a = ways(n - 1);
    long long b = ways(n - 2);
    long long c = ways(n - 4);
    long long total = a + b + c;  // viz: combine
    return total;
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
        out += to_string(ways(n));
        out += '\n';
    }
    cout << out;
    return 0;
}
