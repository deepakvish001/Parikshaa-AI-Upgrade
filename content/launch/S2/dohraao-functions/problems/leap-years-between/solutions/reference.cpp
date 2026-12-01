#include <bits/stdc++.h>
using namespace std;

// Check 400 first, then 100, then 4. The order matters.
bool isLeap(long long y) {
    if (y % 400 == 0) return true;
    if (y % 100 == 0) return false;
    return y % 4 == 0;
}

long long countLeapYears(long long y1, long long y2) {
    long long count = 0;
    for (long long y = y1; y <= y2; y++) {  // <= y2, so the last year is checked too
        if (isLeap(y)) {
            count++;  // viz: leap
        }
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long y1, y2;
        cin >> y1 >> y2;
        long long answer = countLeapYears(y1, y2);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
