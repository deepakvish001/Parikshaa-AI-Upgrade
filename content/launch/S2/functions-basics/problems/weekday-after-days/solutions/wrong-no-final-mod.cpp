#include <bits/stdc++.h>
using namespace std;

string dayName(int d) {
    if (d == 0) return "Monday";
    if (d == 1) return "Tuesday";
    if (d == 2) return "Wednesday";
    if (d == 3) return "Thursday";
    if (d == 4) return "Friday";
    if (d == 5) return "Saturday";
    return "Sunday";
}

// Wrong: computes d + k % 7 and forgets the final % 7. When d + k % 7 is 7 or more
// (Sunday + 1 day = 7), the number is not a day any more and dayName falls through to "Sunday".
int dayAfter(int d, long long k) {
    return d + (int) (k % 7);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int d;
        long long k;
        cin >> d >> k;
        cout << dayName(dayAfter(d, k)) << '\n';
    }
    return 0;
}
