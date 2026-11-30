#include <bits/stdc++.h>
using namespace std;

// Return how many steps the rule (even: n / 2, odd: 3n + 1) takes to reach 1, using recursion.
// The values can pass 2^31, so n is long long.
int stepsToOne(long long n) {
    // TODO: your code here
    return 0;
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
