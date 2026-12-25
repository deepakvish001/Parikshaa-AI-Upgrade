#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

vector<int> typingTimes(const vector<int>& t, const vector<int>& a, const vector<pair<int, int>>& jobs) {
    // TODO: your code here
    return vector<int>(jobs.size(), 0);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
