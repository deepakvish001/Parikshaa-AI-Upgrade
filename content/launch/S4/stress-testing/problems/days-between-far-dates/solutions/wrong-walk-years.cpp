#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: walks the years from the earlier date to the later one, 1 year at a
// time. A query from year 50 to year 9.5 * 10^8 takes about 10^9 steps, and there are 2 * 10^4.
bool isLeap(long long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

const int MONTH[13] = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};

long long dayOfYear(long long d, int m, long long y) {
    long long t = d;
    for (int k = 1; k < m; k++) t += MONTH[k] + (k == 2 && isLeap(y) ? 1 : 0);
    return t;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long d1, y1, d2, y2;
        int m1, m2;
        cin >> d1 >> m1 >> y1 >> d2 >> m2 >> y2;
        if (make_tuple(y1, m1, d1) > make_tuple(y2, m2, d2)) { swap(d1, d2); swap(m1, m2); swap(y1, y2); }
        long long days = 0;
        for (long long y = y1; y < y2; y++) days += isLeap(y) ? 366 : 365;
        days += dayOfYear(d2, m2, y2) - dayOfYear(d1, m1, y1);
        out += to_string(days);
        out += '\n';
    }
    cout << out;
    return 0;
}
