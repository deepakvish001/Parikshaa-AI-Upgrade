#include <bits/stdc++.h>
using namespace std;

// A stop is {a, b, kind number from 1}. Return the number of different minutes.
int doorMinutes(int d, int T, const vector<string>& kinds, const vector<array<int, 3>>& stops) {
    typedef unsigned long long u64;
    int words = (T >> 6) + 1;
    u64 tail = (T & 63) == 63 ? ~0ULL : (1ULL << ((T & 63) + 1)) - 1;
    vector<vector<u64>> shut(kinds.size(), vector<u64>(words, 0));
    for (size_t k = 0; k < kinds.size(); k++) {
        int len = (int)kinds[k].size();
        for (int x = 0; x <= T; x++) {
            if (kinds[k][x % len] == 'X') shut[k][x >> 6] |= 1ULL << (x & 63);
        }
    }
    vector<vector<int>> wait(kinds.size(), vector<int>(T + 1, T + 1));
    for (size_t k = 0; k < kinds.size(); k++) {
        for (int x = T; x >= 0; x--) {
            if (!(shut[k][x >> 6] >> (x & 63) & 1)) wait[k][x] = x;
            else if (x < T) wait[k][x] = wait[k][x + 1];
        }
    }
    vector<char> can(T + 2, 0), then(T + 2, 0);
    for (int x = 0; x <= d; x++) can[x] = 1;
    for (auto [a, b, k] : stops) {
        fill(then.begin(), then.end(), 0);
        for (int x = 0; x <= T; x++) {
            if (!can[x]) continue;
            if (x + a <= T) then[wait[k - 1][x + a]] = 1;
            if (x + b <= T) then[wait[k - 1][x + b]] = 1;
        }
        swap(can, then);
    }
    int found = 0;
    for (int x = 0; x <= T; x++) found += can[x];
    if (found >= 0) return found;
    vector<u64> now(words, 0), after(words, 0);
    for (int x = 0; x <= d; x++) now[x >> 6] |= 1ULL << (x & 63);
    auto orShifted = [&](int by) {
        int w = by >> 6, b = by & 63;
        if (w >= words) return;
        if (b == 0) {
            for (int i = w; i < words; i++) after[i] |= now[i - w];
            return;
        }
        after[w] |= now[0] << b;
        for (int i = w + 1; i < words; i++) after[i] |= now[i - w] << b | now[i - w - 1] >> (64 - b);
    };
    for (auto [a, b, k] : stops) {
        fill(after.begin(), after.end(), 0);
        orShifted(a);
        orShifted(b);
        after[words - 1] &= tail;
        const vector<u64>& wall = shut[k - 1];
        u64 carry = 0;
        for (int i = 0; i < words; i++) {
            u64 sum = (after[i] & wall[i]) + wall[i];
            u64 over = sum < wall[i];
            sum += carry;
            over |= sum < carry;
            carry = over;
            after[i] = (after[i] | sum) & ~wall[i];
        }
        after[words - 1] &= tail;
        swap(now, after);  // viz: carry
    }
    int minutes = 0;
    for (u64 x : now) minutes += __builtin_popcountll(x);
    return minutes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, p, d, T;
    cin >> n >> p >> d >> T;
    vector<string> kinds(p);
    for (auto& s : kinds) cin >> s;
    vector<array<int, 3>> stops(n);
    for (auto& s : stops) cin >> s[0] >> s[1] >> s[2];
    cout << doorMinutes(d, T, kinds, stops) << '\n';
    return 0;
}
