#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// lo and hi are strings of digits. Return the count modulo MOD.
long long countVanishing(const string& lo, const string& hi) {
    int longest = hi.size();
    static long long g[1502][1504];
    g[0][0] = 1;
    for (int r = 1; r <= longest; r++) {
        g[r][0] = 10 * g[r - 1][1] % MOD;
        for (int h = 1; h <= longest; h++) g[r][h] = (9 * g[r - 1][h + 1] + g[r - 1][h - 1]) % MOD;
    }
    auto walk = [&](const string& n, bool withItself) {
        int size = n.size();
        long long total = 0;
        for (int length = 2; length < size; length += 2) total = (total + 9 * g[length - 1][1]) % MOD;
        if (size % 2) return total;
        vector<int> stack;
        for (int i = 0; i < size; i++) {
            long long add = 0;
            for (int d = i == 0 ? 1 : 0; d < n[i] - '0'; d++) {
                int h = stack.size();
                add += g[size - 1 - i][h > 0 && stack.back() == d ? h - 1 : h + 1];
            }
            total = (total + add) % MOD;  // viz: digit
            if (!stack.empty() && stack.back() == n[i] - '0') stack.pop_back();
            else stack.push_back(n[i] - '0');
        }
        if (withItself && stack.empty()) total = (total + 1) % MOD;
        return total;
    };
    return (walk(hi, true) - walk(lo, false) + MOD) % MOD;
}

int main() {
    string lo, hi;
    cin >> lo >> hi;
    cout << countVanishing(lo, hi) << '\n';
    return 0;
}
