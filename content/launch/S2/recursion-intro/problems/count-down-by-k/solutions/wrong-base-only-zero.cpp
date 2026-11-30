#include <bits/stdc++.h>
using namespace std;

// Wrong: the only base case is n == 0. When k does not divide n, the value
// jumps from a small positive number straight past 0 (10, 7, 4, 1, -2, ...)
// and never equals 0, so the calls never stop and the stack overflows.
void countDown(long long n, long long k, string &line) {
    if (n == 0) return;
    string word = to_string(n);
    if (!line.empty()) line += ' ';
    line += word;
    countDown(n - k, k, line);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        string line;
        countDown(n, k, line);
        cout << line << '\n';
    }
    return 0;
}
