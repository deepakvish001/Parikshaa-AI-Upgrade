#include <bits/stdc++.h>
using namespace std;

// a holds the n grades. Return the number of plans modulo 998244353.
long long sealPlans(int n, int K, const vector<long long>& a) {
    const long long MOD = 998244353;
    vector<long long> ways(n + 1, 0), prefix(n + 2, 0), top(n + 1, 0);
    vector<int> lo(n + 1, 0), hi(n + 1, 0);
    ways[0] = 1;
    prefix[1] = 1;
    int front = 0, back = 0;
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        long long grade = a[i - 1] % MOD;
        int start = i - 1;
        while (back > front && top[back - 1] <= grade) {
            back--;
            start = lo[back];
            long long sum = (prefix[hi[back] + 1] - prefix[lo[back]] + MOD) % MOD;
            total = (total - top[back] % MOD * sum % MOD + MOD) % MOD;
        }
        top[back] = grade;
        lo[back] = start;
        hi[back] = i - 1;
        total = (total + grade % MOD * ((prefix[i] - prefix[start] + MOD) % MOD)) % MOD;  // viz: push
        back++;
        int gone = i - K - 1;
        if (gone >= 0) {
            total = (total - top[front] % MOD * ways[gone] % MOD + MOD) % MOD;  // viz: drop
            lo[front]++;
            if (lo[front] > hi[front]) front++;
        }
        ways[i] = total;
        prefix[i + 1] = (prefix[i] + total) % MOD;
    }
    return ways[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, K;
    cin >> n >> K;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << sealPlans(n, K, a) << '\n';
    return 0;
}
