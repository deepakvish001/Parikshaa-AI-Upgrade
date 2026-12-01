#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
long long slowCalls = 0, fastCalls = 0;

// One call per unit of e: e + 1 calls, depth e.
long long slowPower(long long b, long long e) {
    slowCalls++;
    if (e == 0) return 1;
    return b * slowPower(b, e - 1) % MOD;
}

// e is halved each time: about log2(e) + 2 calls, depth the same.
long long fastPower(long long b, long long e) {
    fastCalls++;
    if (e == 0) return 1;
    long long half = fastPower(b, e / 2);  // trust it: b^(e/2)
    long long res = half * half % MOD;
    if (e % 2 == 1) res = res * b % MOD;
    return res;
}

int main() {
    long long e = 1000;
    long long s = slowPower(3, e), f = fastPower(3, e);
    cout << s << " " << f << "\n";
    cout << "slow calls = " << slowCalls << ", fast calls = " << fastCalls << "\n";
    return 0;
}
