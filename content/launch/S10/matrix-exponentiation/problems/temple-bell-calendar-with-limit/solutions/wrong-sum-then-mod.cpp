#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef vector<vector<long long>> Mat;

Mat times(const Mat& x, const Mat& y) {
    int size = x.size();
    Mat z(size, vector<long long>(size, 0));
    for (int i = 0; i < size; i++)
        for (int j = 0; j < size; j++) {
            unsigned long long total = 0;
            for (int k = 0; k < size; k++) total += (unsigned long long)x[i][k] * (unsigned long long)y[k][j] * 4;
            z[i][j] = total / 4 % MOD;
        }
    return z;
}

long long countCalendars(long long n, int k, int m) {
    vector<int> states;
    vector<int> place(1 << (k - 1), -1);
    for (int mask = 0; mask < (1 << (k - 1)); mask++)
        if (__builtin_popcount(mask) <= m) {
            place[mask] = states.size();
            states.push_back(mask);
        }
    int size = states.size();
    Mat step(size, vector<long long>(size, 0));
    for (int mask : states)
        for (int day = 0; day < 2; day++)
            if (__builtin_popcount(mask) + day <= m) {
                int after = ((mask << 1) | day) & ((1 << (k - 1)) - 1);
                step[place[after]][place[mask]]++;
            }
    vector<long long> now(size, 0);
    now[0] = 1;
    for (long long e = n; e > 0; e >>= 1) {
        if (e & 1) {
            vector<long long> out(size, 0);
            for (int i = 0; i < size; i++) {
                for (int j = 0; j < size; j++) out[i] = (out[i] + step[i][j] * now[j]) % MOD;  // viz: row
            }
            now = out;
        }
        step = times(step, step);
    }
    long long total = 0;
    for (long long x : now) total = (total + x) % MOD;
    return total;
}

int main() {
    long long n;
    int k, m;
    cin >> n >> k >> m;
    cout << countCalendars(n, k, m) << '\n';
    return 0;
}
