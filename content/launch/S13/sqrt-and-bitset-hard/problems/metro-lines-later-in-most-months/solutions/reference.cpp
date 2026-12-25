#include <bits/stdc++.h>
using namespace std;

// delay[x] holds the m delays of line x. Return the answers in the order of the lines.
vector<int> linesBeaten(int n, int m, int t, const vector<vector<int>>& delay) {
    typedef unsigned long long u64;
    const int WORDS = 16, CHUNK = WORDS * 64;
    vector<vector<int>> order(m, vector<int>(n));
    for (int d = 0; d < m; d++) {
        for (int x = 0; x < n; x++) order[d][x] = x;
        sort(order[d].begin(), order[d].end(), [&](int x, int y) { return delay[x][d] > delay[y][d]; });
    }
    vector<int> beaten(n, 0);
    vector<vector<u64>> table(m, vector<u64>((CHUNK + 1) * WORDS));
    vector<vector<int>> spot(m, vector<int>(n));
    for (int low = 0; low < n; low += CHUNK) {
        int high = min(n, low + CHUNK);
        for (int d = 0; d < m; d++) {
            // row c of the table: the c lines of the chunk with the largest delays
            fill(table[d].begin(), table[d].begin() + WORDS, 0);
            int have = 0, shown = 0;
            for (int i = 0; i < n; i++) {
                int y = order[d][i];
                if (i == 0 || delay[y][d] != delay[order[d][i - 1]][d]) shown = have;
                spot[d][y] = shown;
                if (low <= y && y < high) {
                    u64* row = &table[d][have * WORDS];
                    copy(row, row + WORDS, row + WORDS);
                    have++;
                    row[WORDS + ((y - low) >> 6)] |= 1ULL << ((y - low) & 63);
                }
            }
        }
        for (int x = 0; x < n; x++) {
            u64 ones[WORDS], twos[WORDS], fours[WORDS], yes[WORDS];
            int need = 8 - t;
            for (int w = 0; w < WORDS; w++) {
                ones[w] = need & 1 ? ~0ULL : 0;
                twos[w] = need & 2 ? ~0ULL : 0;
                fours[w] = need & 4 ? ~0ULL : 0;
                yes[w] = 0;
            }
            for (int d = 0; d < m; d++) {
                const u64* mask = &table[d][spot[d][x] * WORDS];  // viz: add
                for (int w = 0; w < WORDS; w++) {
                    u64 carry = ones[w] & mask[w];
                    ones[w] ^= mask[w];
                    u64 more = twos[w] & carry;
                    twos[w] ^= carry;
                    yes[w] |= fours[w] & more;
                    fours[w] ^= more;
                }
            }
            for (int w = 0; w < WORDS; w++) beaten[x] += __builtin_popcountll(yes[w]);
        }
    }
    return beaten;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, t;
    cin >> n >> m >> t;
    vector<vector<int>> delay(n, vector<int>(m));
    for (auto& row : delay) {
        for (int& x : row) cin >> x;
    }
    for (int x : linesBeaten(n, m, t, delay)) cout << x << '\n';
    return 0;
}
