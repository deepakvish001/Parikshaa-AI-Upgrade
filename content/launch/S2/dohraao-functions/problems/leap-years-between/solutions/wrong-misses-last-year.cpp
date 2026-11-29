#include <bits/stdc++.h>
using namespace std;

bool isLeap(long long y) {
    if (y % 400 == 0) return true;
    if (y % 100 == 0) return false;
    return y % 4 == 0;
}

// Wrong: the loop runs while y < y2, so the last year y2 is never checked.
long long countLeapYears(long long y1, long long y2) {
    long long count = 0;
    for (long long y = y1; y < y2; y++) {
        if (isLeap(y)) count++;
    }
    return count;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long y1, y2;
        cin >> y1 >> y2;
        cout << countLeapYears(y1, y2) << '\n';
    }
    return 0;
}
