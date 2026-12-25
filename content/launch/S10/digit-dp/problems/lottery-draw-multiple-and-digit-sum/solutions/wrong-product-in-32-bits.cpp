#include <bits/stdc++.h>
using namespace std;

// Tickets 1..n that are divisible by k and have digit sum s.
long long countWinners(long long n, long long k, int s) {
    long long block = 1;
    for (int i = 0; i < (int)to_string(n).size() / 2; i++) block *= 10;
    long long top = n / block, rest = n % block;
    long long size = max(block, top + 1);
    vector<int> digits(size, 0);
    for (long long i = 1; i < size; i++) digits[i] = digits[i / 10] + i % 10;
    vector<long long> keys(block);
    for (long long lo = 0; lo < block; lo++) keys[lo] = digits[lo] * k + lo % k;
    unordered_map<long long, int> table;
    table.reserve(block * 2);
    for (long long key : keys) table[key]++;
    long long total = 0;
    for (long long hi = 0; hi < top; hi++) {
        int want = s - digits[hi];
        if (want >= 0) {
            auto it = table.find(want * k + (k - (int)((unsigned)hi * (unsigned)block) % k) % k);
            if (it != table.end()) total += it->second;  // viz: high
        }
    }
    int want = s - digits[top];
    for (long long lo = 0; lo <= rest; lo++)
        if (digits[lo] == want && (top * block + lo) % k == 0) total++;
    return total;
}

int main() {
    long long n, k;
    int s;
    cin >> n >> k >> s;
    cout << countWinners(n, k, s) << '\n';
    return 0;
}
