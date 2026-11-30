#include <bits/stdc++.h>
using namespace std;

// The ticket is text: add the value of every digit character.
long long textDigitSum(const string& ticket) {
    long long total = 0;
    for (char ch : ticket) total += ch - '0';
    return total;
}

// Recursion on a number: last digit + digit sum of the rest.
long long digitSum(long long n) {
    if (n < 10) return n;
    return n % 10 + digitSum(n / 10);
}

long long digitalRoot(long long n) {
    if (n < 10) return n;  // base case: one digit left
    long long s = digitSum(n);  // viz: again
    return digitalRoot(s);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string ticket;
        cin >> ticket;
        long long total = textDigitSum(ticket);  // viz: sum
        long long answer = digitalRoot(total);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
