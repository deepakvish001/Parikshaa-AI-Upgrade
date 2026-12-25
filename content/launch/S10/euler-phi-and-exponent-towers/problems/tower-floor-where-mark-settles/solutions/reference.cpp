#include <bits/stdc++.h>
using namespace std;

// Return {H, mark}.
pair<int, long long> steadyFloor(long long a, long long m) {
    vector<long long> chain = {m};
    while (chain.back() > 1) {
        long long rest = chain.back(), phi = rest;
        for (long long p = 2; p * p <= rest; p++) {
            if (rest % p != 0) continue;
            while (rest % p == 0) rest /= p;
            phi -= phi / p;
        }
        if (rest > 1) phi -= phi / rest;
        chain.push_back(phi);  // viz: chain
    }
    int size = chain.size();
    vector<long long> row(size, 1), marks;
    for (int floor = 0; floor < 40; floor++) {
        vector<long long> fresh(size, 1);
        for (int i = 0; i + 1 < size; i++) {
            long long mod = chain[i], e = row[i + 1];
            auto cut = [mod](long long v) { return v < mod ? v : v % mod + mod; };
            long long value = cut(1), base = cut(a);
            while (e > 0) {
                if (e & 1) value = cut(value * base);
                e >>= 1;
                if (e > 0) base = cut(base * base);
            }
            fresh[i] = value;
        }
        row = fresh;
        marks.push_back(row[0] % m);
    }
    int h = 40;
    while (h > 1 && marks[h - 2] == marks[39]) h--;
    return {h, marks[39]};
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        long long a, m;
        cin >> a >> m;
        auto [h, mark] = steadyFloor(a, m);
        cout << h << ' ' << mark << '\n';
    }
    return 0;
}
