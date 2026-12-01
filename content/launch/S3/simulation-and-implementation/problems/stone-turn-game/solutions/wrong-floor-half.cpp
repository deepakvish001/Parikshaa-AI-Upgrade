#include <bits/stdc++.h>
using namespace std;

// Bug: takes half rounded DOWN (and at least 1 marble, so a pile of 1 can still be
// emptied). A pile of 5 then goes 5 -> 3 -> 2 -> 1 -> 0 (4 turns) instead of
// 5 -> 2 -> 1 -> 0 (3 turns): on sample 1 it prints 10 turns instead of 8.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        while (x > 0) {
            x -= max(1LL, x / 2);
            total++;
        }
    }
    string letters(n, 'A');
    for (int i = 0; i < n; i++) letters[i] = ((total - n + i + 1) % 2 == 1) ? 'A' : 'B';
    cout << total << "\n" << letters << "\n";
    return 0;
}
