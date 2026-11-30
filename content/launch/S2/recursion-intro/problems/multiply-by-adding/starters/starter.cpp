#include <bits/stdc++.h>
using namespace std;

// Return a * b using only addition and recursion (no * operator).
long long multiply(long long a, int b) {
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
        long long a;
        int b;
        cin >> a >> b;
        out += to_string(multiply(a, b));
        out += '\n';
    }
    cout << out;
    return 0;
}
