#include <bits/stdc++.h>
using namespace std;

// Bug: one recursive call per day. With n = 10^6 the calls nest 10^6 deep, and the stack
// (usually 8 MB) runs out long before that: the program crashes.
const long long MOD = 1000000007LL;
int n;
string s;
long long lastBalance;

long long walk(int i, long long balance) {
    if (i == n) {
        lastBalance = balance;
        return 0;
    }
    balance += s[i] - '0';
    long long rest = walk(i + 1, balance);
    return (balance + rest) % MOD;
}

int main() {
    cin >> n >> s;
    long long total = walk(0, 0);
    cout << lastBalance << "\n" << total << "\n";
    return 0;
}
