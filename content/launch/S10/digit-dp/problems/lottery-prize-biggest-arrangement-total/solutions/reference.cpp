#include <bits/stdc++.h>
using namespace std;

// n is N as a string. Return the sum of all prizes modulo 1000000007.
long long prizeFund(const string& n) {
    const long long mod = 1000000007;
    int width = n.size();
    vector<long long> power(width + 1, 1), ones(width + 1, 0), weight(width + 1);
    for (int i = 1; i <= width; i++) {
        power[i] = power[i - 1] * 10 % mod;
        ones[i] = (ones[i - 1] * 10 + 1) % mod;
    }
    for (int c = 0; c <= width; c++) weight[c] = ones[c] * power[width - c] % mod;
    long long total = 0;
    for (int t = 1; t <= 9; t++) {
        vector<long long> loose(width + 2, 0);
        int tight = 0;
        for (int i = 0; i < width; i++) {
            int b = n[i] - '0';
            for (int c = i + 1; c >= 0; c--)
                loose[c] = (loose[c] * t + (c > 0 ? loose[c - 1] : 0) * (10 - t)) % mod;
            loose[tight] += min(b, t);
            loose[tight + 1] += max(0, b - t);
            if (b >= t) tight++;
        }
        loose[tight] += 1;
        for (int c = 0; c <= width; c++) total = (total + loose[c] % mod * weight[c]) % mod;  // viz: level
    }
    return total;
}

int main() {
    string n;
    cin >> n;
    cout << prizeFund(n) << '\n';
    return 0;
}
