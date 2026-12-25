#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long rareWindows(int n, int m, long long k) {
    typedef vector<int> Name;  // places with the same number must hold the same kind
    auto fits = [&](const Name& name, int p) {
        for (int i = 0; i + p < m; i++) {
            if (name[i] != name[i + p]) return false;
        }
        return true;
    };
    Name start(m);
    iota(start.begin(), start.end(), 0);
    map<int, Name> names = {{0, start}};  // set of shifts as a bit mask
    vector<int> waiting = {0};
    while (!waiting.empty()) {
        Name name = names[waiting.back()];
        waiting.pop_back();
        for (int p = 1; p < m; p++) {
            if (fits(name, p)) continue;
            Name more = name;
            for (int i = 0; i + p < m; i++) {
                int a = min(more[i], more[i + p]), b = max(more[i], more[i + p]);
                if (a == b) continue;
                for (int& x : more) {
                    if (x == b) x = a;
                }
            }
            int bits = 0;
            for (int q = 1; q < m; q++) {
                if (fits(more, q)) bits |= 1 << q;
            }
            if (names.emplace(bits, more).second) waiting.push_back(bits);
        }
    }

    // patterns whose shifts are exactly this set: take away the larger sets
    vector<pair<int, int>> order;
    for (auto& [bits, name] : names) order.push_back({-__builtin_popcount(bits), bits});
    sort(order.begin(), order.end());
    vector<pair<int, long long>> groups;
    for (auto& [size, bits] : order) {
        const Name& name = names[bits];
        long long patterns = 1;
        for (int i = 0; i < m; i++) {
            if (name[i] == i) patterns = patterns * k % MOD;
        }
        for (auto& [other, amount] : groups) {
            if ((other & bits) == bits) patterns = (patterns + MOD - amount) % MOD;
        }
        groups.push_back({bits, patterns});
    }

    int last = n - m;
    long long answer = 0;
    for (auto& [bits, patterns] : groups) {
        vector<int> shifts;
        for (int p = 1; p < m; p++) {
            if (bits >> p & 1) shifts.push_back(p);
        }
        // before[i]: rows of i jars after which the pattern can stand without having appeared
        vector<long long> before(last + 1);
        long long carried = 0;  // before[i-1] and the terms of its shifts
        for (int i = 0; i <= last; i++) {
            long long back = 0;
            for (int p : shifts) {
                if (p > i) break;
                back += before[i - p];
            }
            back %= MOD;
            long long value = (long long)((unsigned)k * (unsigned)carried) % MOD + MOD - back;
            if (i == 0) value++;
            if (i >= m) value += MOD - before[i - m];
            before[i] = value % MOD;
            carried = (before[i] + back) % MOD;
        }
        long long once = 0;
        for (int i = 0; i <= last; i++) once = (once + before[i] * before[last - i]) % MOD;
        answer = (answer + patterns * once) % MOD;  // viz: group
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    cout << rareWindows(n, m, k) << '\n';
    return 0;
}
