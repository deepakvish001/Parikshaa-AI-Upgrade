#include <bits/stdc++.h>
using namespace std;

const int BEFORE[11] = {0, 0, 4, 5, 6, 8, 9, 10, 14, 14, 15};

long long upto(long long n) {
    long long total = 0;
    for (long long power = 1; power <= n; power *= 10) {
        long long moves = n / power;
        total += moves / 10 * BEFORE[10] + BEFORE[moves % 10];  // viz: place
        if (power > n / 10) break;
    }
    return total;
}

long long lampsLit(long long L, long long R) {
    return upto(R) - upto(L);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long L, R;
        cin >> L >> R;
        cout << lampsLit(L, R) << '\n';
    }
    return 0;
}
