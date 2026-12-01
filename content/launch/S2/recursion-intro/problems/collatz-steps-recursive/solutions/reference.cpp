#include <bits/stdc++.h>
using namespace std;

int stepsToOne(long long n) {
    // Base case: n is already 1, so no more steps are needed.
    if (n == 1) return 0;  // viz: base
    // One step of the rule. 3n + 1 can pass 2^31 (up to about 5.7 * 10^10), so n is long long.
    long long nxt;
    if (n % 2 == 0) nxt = n / 2;
    else nxt = 3 * n + 1;
    // Leap of faith: stepsToOne(nxt) counts the steps from nxt. This step adds 1.
    int rest = stepsToOne(nxt);
    int total = 1 + rest;  // viz: step
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        out += to_string(stepsToOne(n));
        out += '\n';
    }
    cout << out;
    return 0;
}
