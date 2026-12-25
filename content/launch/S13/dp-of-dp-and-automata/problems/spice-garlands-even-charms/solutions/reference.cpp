#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long powMod(long long a, long long e) {
    long long r = 1;
    for (a %= MOD; e > 0; e >>= 1, a = a * a % MOD) {
        if (e & 1) r = r * a % MOD;
    }
    return r;
}

long long evenGarlands(int n, int k, const vector<string>& charms) {
    // the automaton: state 0 is "nothing read", odd[s] = an odd number of charms ends in s
    vector<array<int, 26>> child(1);
    child[0].fill(-1);
    vector<int> odd(1, 0);
    for (const string& charm : charms) {
        int s = 0;
        for (char ch : charm) {
            int x = ch - 'a';
            if (child[s][x] < 0) {
                child[s][x] = (int)child.size();
                child.emplace_back();
                child.back().fill(-1);
                odd.push_back(0);
            }
            s = child[s][x];
        }
        odd[s] ^= 1;
    }
    int size = (int)child.size();
    vector<int> back(size, 0), order = {0};
    for (size_t i = 0; i < order.size(); i++) {
        int s = order[i];
        for (int x = 0; x < k; x++) {
            int t = child[s][x];
            int other = s ? child[back[s]][x] : 0;
            if (t < 0) {
                child[s][x] = other;
            } else {
                back[t] = other;
                odd[t] ^= odd[other];
                order.push_back(t);
            }
        }
    }

    typedef vector<vector<long long>> Matrix;
    Matrix step(size, vector<long long>(size, 0));
    for (int s = 0; s < size; s++) {
        for (int x = 0; x < k; x++) {
            int t = child[s][x];
            step[s][t] = (step[s][t] + (odd[t] ? MOD - 1 : 1)) % MOD;
        }
    }

    // traces of the first powers: even minus odd blocks of this length
    vector<long long> traces = {size};
    Matrix power = step;
    for (int i = 0; i < size; i++) {
        long long sum = 0;
        for (int s = 0; s < size; s++) sum += power[s][s];
        traces.push_back(sum % MOD);  // viz: trace
        Matrix fresh(size, vector<long long>(size, 0));
        for (int a = 0; a < size; a++) {
            for (int b = 0; b < size; b++) {
                if (!power[a][b]) continue;
                for (int c = 0; c < size; c++) {
                    fresh[a][c] = (fresh[a][c] + power[a][b] * step[b][c]) % MOD;
                }
            }
        }
        power = fresh;
    }

    // Newton's identities: x^size = rule[0] + rule[1] x + ... + rule[size-1] x^(size-1)
    vector<long long> part = {1}, rule(size);
    for (int i = 1; i <= size; i++) {
        long long total = 0;
        for (int j = 1; j <= i; j++) {
            long long term = traces[j] * part[i - j] % MOD;
            total = (total + (j % 2 ? term : MOD - term)) % MOD;
        }
        part.push_back(total * powMod(i, MOD - 2) % MOD);
        rule[size - i] = i % 2 ? part[i] : (MOD - part[i]) % MOD;
    }

    auto signedBlocks = [&](int d) {
        vector<long long> value(size, 0), square(2 * size);
        value[0] = 1;
        for (int bit = 30; bit >= 0; bit--) {
            if (d >> bit == 0) continue;
            fill(square.begin(), square.end(), 0);
            int shift = d >> bit & 1;
            for (int i = 0; i < size; i++) {
                if (!value[i]) continue;
                for (int j = 0; j < size; j++) {
                    square[i + j + shift] = (square[i + j + shift] + value[i] * value[j]) % MOD;
                }
            }
            for (int top = 2 * size - 1; top >= size; top--) {
                long long x = square[top];
                if (!x) continue;
                for (int i = 0; i < size; i++) {
                    square[top - size + i] = (square[top - size + i] + x * rule[i]) % MOD;
                }
            }
            copy(square.begin(), square.begin() + size, value.begin());
        }
        long long sum = 0;
        for (int i = 0; i < size; i++) sum = (sum + value[i] * traces[i]) % MOD;
        return sum;
    };

    vector<int> primes;
    int rest = n;
    for (int q = 2; (long long)q * q <= rest; q++) {
        if (rest % q) continue;
        primes.push_back(q);
        while (rest % q == 0) rest /= q;
    }
    if (rest > 1) primes.push_back(rest);

    long long answer = 0;
    auto add = [&](int block) {
        int times = n / block;
        long long turns = times;
        for (int q : primes) {
            if (times % q == 0) turns -= turns / q;
        }
        long long fixed = powMod(k, block);
        if (times % 2 == 1) fixed = (fixed + signedBlocks(block)) % MOD * ((MOD + 1) / 2) % MOD;
        answer = (answer + turns * fixed) % MOD;
    };
    for (int d = 1; (long long)d * d <= n; d++) {
        if (n % d) continue;
        add(d);
        if (n / d != d) add(n / d);
    }
    return answer * powMod(n, MOD - 2) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, p;
    cin >> n >> k >> p;
    vector<string> charms(p);
    for (auto& charm : charms) cin >> charm;
    cout << evenGarlands(n, k, charms) << '\n';
    return 0;
}
