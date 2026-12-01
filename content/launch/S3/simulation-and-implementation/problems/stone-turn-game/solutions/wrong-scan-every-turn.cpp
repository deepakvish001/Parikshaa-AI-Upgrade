#include <bits/stdc++.h>
using namespace std;

// Bug: correct but slow. It plays every turn and scans all n piles to find the largest.
// There are up to 60 * n turns, so the work is up to 60 * n * n: with n = 5 * 10^4
// piles of 10^18 that is 1.5 * 10^11 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    string letters(n, '?');
    long long turn = 0;
    while (true) {
        int best = 0;
        for (int i = 1; i < n; i++)
            if (a[i] > a[best]) best = i;
        if (a[best] == 0) break;
        turn++;
        a[best] -= (a[best] + 1) / 2;
        if (a[best] == 0) letters[best] = (turn % 2 == 1) ? 'A' : 'B';
    }
    cout << turn << "\n" << letters << "\n";
    return 0;
}
