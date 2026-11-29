#include <bits/stdc++.h>
using namespace std;

// Bug: finds the divisors of j in pairs (i, j / i) for i up to sqrt(j), which is fine
// (about n * sqrt(n) steps), but when j is a perfect square, i == j / i and it adds a[i] twice.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    string line;
    for (int j = 1; j <= n; j++) {
        int total = 0;
        for (int i = 1; i * i <= j; i++)
            if (j % i == 0) total += a[i] + a[j / i];
        if (j > 1) line += ' ';
        line += to_string(total);
    }
    line += '\n';
    cout << line;
    return 0;
}
