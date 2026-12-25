#include <bits/stdc++.h>
using namespace std;

long long countSizes(long long n, long long K, long long p, int e) {
    vector<long long> top, cap;
    for (long long x = n, y = K; x > 0; x /= p, y /= p) {
        top.push_back((long long)((double)x) % p);
        cap.push_back(y % p);
    }
    int length = top.size();
    if (e >= length) return 0;
    // counts may pass 2^64 on the way; the final answer fits, so wrapping is harmless
    typedef unsigned long long u64;
    vector<u64> ways(6 * (e + 1), 0), after(6 * (e + 1), 0);
    ways[1 * (e + 1)] = 1;
    for (int i = 0; i < length; i++) {
        long long a = top[i], h = cap[i];
        fill(after.begin(), after.end(), 0);
        for (int borrow = 0; borrow < 2; borrow++) {
            for (int side = 0; side < 3; side++) {
                const u64* row = &ways[(borrow * 3 + side) * (e + 1)];
                for (int out = 0; out < 2; out++) {
                    long long low = out ? a - borrow + 1 : 0;
                    long long high = out ? p - 1 : a - borrow;
                    if (low > high) continue;
                    long long under = max(0LL, min(high, h - 1) - low + 1);  // viz: split
                    long long over = max(0LL, high - max(low, h + 1) + 1);
                    long long same = (low <= h && h <= high) ? 1 : 0;
                    long long choices[3] = {under, 0, over};
                    choices[side] += same;
                    for (int next = 0; next < 3; next++) {
                        u64* target = &after[(out * 3 + next) * (e + 1)];
                        for (int c = 0; c <= e; c++) target[min(e, c + out)] += row[c] * (u64)choices[next];
                    }
                }
            }
        }
        ways.swap(after);
    }
    return (long long)(ways[e] + ways[(e + 1) + e]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, K, p;
        int e;
        cin >> n >> K >> p >> e;
        cout << countSizes(n, K, p, e) << '\n';
    }
    return 0;
}
