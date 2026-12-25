#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007LL;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

vector<long long> countRings(int k, const vector<int>& queries) {
    int top = 0;
    for (int n : queries) top = n > top ? n : top;
    vector<long long> fact(top + 1, 1), inv(top + 1, 1), ways(top + 1, 0);
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % M;
    inv[top] = power(fact[top], M - 2);
    for (int i = top; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    ways[0] = 1;
    long long running = 0;
    for (int n = 1; n <= top; n++) {
        if (n >= k) {
            running = (running + ways[n - k] * inv[n - k]) % M;  // viz: add
        }
        ways[n] = fact[n - 1] * running % M;  // viz: ring
    }
    vector<long long> out;
    for (int n : queries) out.push_back(ways[n]);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, k;
    cin >> q >> k;
    vector<int> queries(q);
    for (int& x : queries) cin >> x;
    for (long long v : countRings(k, queries)) cout << v << '\n';
    return 0;
}
