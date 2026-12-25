#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// m[j][x][y] counts the ways from state x to state y with j different places
struct Table {
    int rows, size, t;
    vector<long long> cell;
    Table(int rows, int size, int t) : rows(rows), size(size), t(t), cell((t + 1) * rows * size, 0) {}
    long long& at(int j, int x, int y) { return cell[(j * rows + x) * size + y]; }
};

Table times(Table& a, Table& b) {
    Table c(a.rows, a.size, a.t);
    for (int i = 0; i <= a.t; i++) {
        for (int x = 0; x < a.rows; x++) {
            for (int z = 0; z < a.size; z++) {
                long long p = a.at(i, x, z);
                if (!p) continue;
                for (int j = 0; i + j <= a.t; j++) {
                    long long* to = &c.at(i + j, x, 0);
                    long long* from = &b.at(j, z, 0);
                    for (int y = 0; y < a.size; y++) to[y] = (to[y] + p * from[y]) % MOD;
                }
            }
        }
    }
    return c;
}

long long riskyTags(int B, long long L, int k, int c, int t) {
    int size = k * k;
    vector<array<int, 4>> low, high;
    for (int carry = 0; carry < k; carry++) {
        for (int a = 0; a < B; a++) {
            int out = (k * a + carry) / B, digit = (k * a + carry) % B;
            low.push_back({carry, out, a, digit});  // viz: low
            high.push_back({out, carry, a, digit});
        }
    }

    Table step(size, size, t);
    for (auto& [into, out, a, v] : low) {
        for (auto& [need, guess, b, w] : high) {
            int miss = (v != b) + (w != a);
            if (miss <= t) step.at(miss, into * k + need, out * k + guess)++;
        }
    }

    Table row(1, size, t);
    row.at(0, 0, c * k) = 1;
    for (int pairs = (int)(L / 2) & 2147483647; pairs > 0; pairs >>= 1) {
        if (pairs & 1) row = times(row, step);
        if (pairs > 1) step = times(step, step);
    }

    long long answer = 0;
    for (int carry = 0; carry < k; carry++) {
        for (int need = 0; need < k; need++) {
            if (L % 2 == 0) {
                if (carry != need) continue;
                for (int j = 0; j <= t; j++) answer += row.at(j, 0, carry * k + need);
                continue;
            }
            for (int a = 0; a < B; a++) {
                int out = (k * a + carry) / B, digit = (k * a + carry) % B;
                if (out != need) continue;
                int miss = digit != a;
                for (int j = 0; j + miss <= t; j++) answer += row.at(j, 0, carry * k + need);
            }
        }
    }
    return answer % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int B, k, c, t;
    long long L;
    cin >> B >> L >> k >> c >> t;
    cout << riskyTags(B, L, k, c, t) << '\n';
    return 0;
}
