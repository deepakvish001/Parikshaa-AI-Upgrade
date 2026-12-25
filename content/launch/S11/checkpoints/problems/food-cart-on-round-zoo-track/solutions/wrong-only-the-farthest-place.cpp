#include <bits/stdc++.h>
using namespace std;

// Return the minute by which every hungry enclosure has food, or -1.
long long lastFed(long long n, long long k, const vector<int>& hungry) {
    long long a = k % n, b = n, u = 1, v = 0;
    while (b) {
        long long q = a / b;
        long long r = a - q * b;
        a = b;
        b = r;
        long long w = u - q * v;
        u = v;
        v = w;
    }
    long long g = a;  // viz: gcd
    long long size = n / g;
    long long inverse = (u % size + size) % size;
    long long best = 0;
    for (int y : hungry)
        if (y % g) return -1;
    for (long long x : {(long long)*max_element(hungry.begin(), hungry.end())}) {
        if (x % g) return -1;
        best = max(best, x / g * inverse % size);  // viz: place
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, k;
    int m;
    cin >> n >> k >> m;
    vector<int> hungry(m);
    for (int& x : hungry) cin >> x;
    cout << lastFed(n, k, hungry) << '\n';
    return 0;
}
