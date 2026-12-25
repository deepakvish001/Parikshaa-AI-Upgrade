#include <bits/stdc++.h>
using namespace std;

vector<pair<long long, int>> primesOf(long long x) {
    vector<pair<long long, int>> found;
    for (long long p = 2; p * p <= x; p += p == 2 ? 1 : 2) {
        int k = 0;
        while (x % p == 0) {
            x /= p;
            k++;
        }
        if (k) found.push_back({p, k});
    }
    if (x > 1) found.push_back({x, 1});
    return found;
}

// Return the number of lamps over D evenings modulo 1000000007.
long long luckyTotal(long long n, long long a, long long D) {
    // TODO: your code here
    return 0;
}

int main() {
    // read the input, solve, print
    return 0;
}
