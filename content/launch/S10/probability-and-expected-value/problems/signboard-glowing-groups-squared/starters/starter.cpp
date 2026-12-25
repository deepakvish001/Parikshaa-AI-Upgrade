#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

struct State {
    long long w, s, q;
};

long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

int expectedBill(const vector<int>& a, const vector<pair<int, int>>& wires) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
