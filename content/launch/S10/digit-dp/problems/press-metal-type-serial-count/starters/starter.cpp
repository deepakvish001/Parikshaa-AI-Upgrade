#include <bits/stdc++.h>
using namespace std;

long long choose[45][45];
const long long MOD = 1000000007;

vector<long long> ways(int places, const vector<int>& left) {
    vector<long long> f(places + 1, 0);
    f[0] = 1;
    for (int cap : left) {
        for (int have = places; have > 0; have--) {
            long long total = f[have];
            for (int j = 1; j <= min(cap, have); j++) total = (total + f[have - j] * choose[have][j]) % MOD;
            f[have] = total;
        }
    }
    return f;
}

// n is N as a string, stock has 10 values. Return the count modulo 1000000007.
long long countSettable(const string& n, const vector<int>& stock) {
    // TODO: your code here
    return 0;
}

int main() {
    // read the input, solve, print
    return 0;
}
