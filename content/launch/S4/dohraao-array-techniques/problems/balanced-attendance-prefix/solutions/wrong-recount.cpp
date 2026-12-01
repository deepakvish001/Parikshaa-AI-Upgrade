#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: for every length d it counts the P and the A of days 1..d again.
// With n = 8 * 10^5 that is about n^2 / 2 = 3.2 * 10^11 character checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int count = 0;
    for (int d = 1; d <= n; d++) {
        int p = 0, a = 0;
        for (int j = 0; j < d; j++) {
            if (s[j] == 'P') p++;
            else if (s[j] == 'A') a++;
        }
        if (p == a) count++;
    }
    cout << count << "\n";
    return 0;
}
