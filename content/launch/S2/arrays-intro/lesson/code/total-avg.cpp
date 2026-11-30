#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> runs(n);
    for (int i = 0; i < n; i++) cin >> runs[i];
    long long total = 0;
    for (int i = 0; i < n; i++) total += runs[i];
    cout << "total " << total << '\n';
    // How many matches scored at least the average? Compare runs[i] * n with total (no decimals needed).
    int atLeast = 0;
    for (int i = 0; i < n; i++)
        if (1LL * runs[i] * n >= total) atLeast++;
    cout << "at or above average " << atLeast << '\n';
    return 0;
}
