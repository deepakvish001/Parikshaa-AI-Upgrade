#include <bits/stdc++.h>
using namespace std;

// Add n, n - k, n - 2k, ... to line (separated by single spaces) while the value
// is above 0, using recursion.
void countDown(long long n, long long k, string &line) {
    // TODO: your code here
    return;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        string line;
        countDown(n, k, line);
        out += line;
        out += '\n';
    }
    cout << out;
    return 0;
}
