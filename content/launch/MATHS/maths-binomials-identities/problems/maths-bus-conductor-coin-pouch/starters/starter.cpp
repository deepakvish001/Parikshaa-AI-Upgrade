#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007LL;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

long long countQueues(int a, int b, int c, int d) {
    // TODO: your code here
    return 0;
}

int main() {
    // read the input, solve, print
    return 0;
}
