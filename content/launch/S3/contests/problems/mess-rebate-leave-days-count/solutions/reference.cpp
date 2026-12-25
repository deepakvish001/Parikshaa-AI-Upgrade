#include <bits/stdc++.h>
using namespace std;

// days holds 'P', 'A' and 'H'; k is the shortest paid leave.
int rebateDays(const string& days, int k) {
    int total = 0, run = 0;
    for (char ch : days + "P") {
        if (ch == 'A') {
            run++;  // viz: away
        } else if (ch == 'P') {
            if (run >= k) total += run;  // viz: paid
            run = 0;
        }
    }
    return total;
}

int main() {
    int k;
    string days;
    cin >> k >> days;
    cout << rebateDays(days, k) << '\n';
    return 0;
}
