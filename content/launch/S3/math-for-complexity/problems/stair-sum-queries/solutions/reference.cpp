#include <bits/stdc++.h>
using namespace std;

// n * (n + 1) reaches about 10^18 for n = 10^9, so every value is long long.
long long stairSum(long long n) {
    long long both = n * (n + 1);   // viz: pairs
    long long total = both / 2;     // viz: halve
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 0; i < t; i++) {
        long long n;
        cin >> n;
        out += to_string(stairSum(n));   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
