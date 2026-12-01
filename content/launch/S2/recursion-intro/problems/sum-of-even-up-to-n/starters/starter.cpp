#include <bits/stdc++.h>
using namespace std;

// Return 2 + 4 + ... up to n (0 if there is no even number), using recursion.
long long evenSum(int n) {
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
        int n;
        cin >> n;
        out += to_string(evenSum(n));
        out += '\n';
    }
    cout << out;
    return 0;
}
