#include <bits/stdc++.h>
using namespace std;

// The largest answer is 5000 * 5001 / 2 = 12502500, so int is enough.
int sumTo(int n) {
    // Base case: the sum of no numbers is 0.
    if (n == 0) {
        return 0;  // viz: base
    }
    // Leap of faith: sumTo(n - 1) is 1 + 2 + ... + (n - 1). Add n to it.
    int rest = sumTo(n - 1);  // viz: back
    return rest + n;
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
        int answer = sumTo(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
