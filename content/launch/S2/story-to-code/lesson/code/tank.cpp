#include <bits/stdc++.h>
using namespace std;

// A tank holds c litres. A pipe fills a litres per hour and a leak loses b litres per hour.
// After how many whole hours is it full? If it never fills, print NEVER.
string hoursToFill(long long c, long long a, long long b) {
    long long net = a - b;
    if (net <= 0) return "NEVER";
    long long hours = (c + net - 1) / net;   // round up: a part hour counts as an hour
    return to_string(hours);
}

int main() {
    cout << hoursToFill(10, 4, 1) << '\n';   // net 3: 3, 6, 9, 12 -> 4 hours
    cout << hoursToFill(12, 4, 1) << '\n';   // exactly 4 hours
    cout << hoursToFill(10, 2, 2) << '\n';   // net 0: never
    return 0;
}
