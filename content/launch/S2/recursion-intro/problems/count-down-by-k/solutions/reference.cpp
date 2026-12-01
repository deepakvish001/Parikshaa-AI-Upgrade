#include <bits/stdc++.h>
using namespace std;

void countDown(long long n, long long k, string &line) {
    // Base case: the tank is empty (0 or less is left), so nothing more is noted.
    if (n <= 0) return;  // viz: base
    // Note this reading on the way down, then trust countDown(n - k) for the rest.
    if (!line.empty()) line += ' ';
    line += to_string(n);  // viz: say
    countDown(n - k, k, line);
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
