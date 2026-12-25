#include <bits/stdc++.h>
using namespace std;

static const int WORDS = 1600;
static uint64_t level_bits[18][WORDS];
static vector<char> needed;
static vector<vector<int>> asked;
static vector<int> start_of;
static string result;

static void walk(int d, int depth) {
    const uint64_t* cur = level_bits[depth];
    for (int i : asked[d]) {
        int s = start_of[i];
        result[i] = (cur[s >> 6] >> (s & 63)) & 1 ? '1' : '0';  // viz: read
    }
    int k = 0;
    while ((1 << k) <= d) k++;
    for (; k < 17; k++) {
        int child = d | (1 << k);
        if (!needed[child]) continue;
        uint64_t* next = level_bits[depth + 1];
        int step = 1 << k, w = step >> 6, b = step & 63;
        for (int x = 0; x < WORDS; x++) {
            uint64_t low = x + w < WORDS ? cur[x + w] : 0;
            uint64_t high = x + w + 1 < WORDS ? cur[x + w + 1] : 0;
            uint64_t moved = b ? (low >> b) | (high << (64 - b)) : low;
            next[x] = cur[x] ^ moved;
        }
        walk(child, depth + 1);
    }
}
// parts: pairs (l, r). Return a string with one colour per part.
string topStones(int n, const string& row, const vector<pair<int, int>>& parts) {
    int q = parts.size();
    asked.assign(1 << 17, {});
    needed.assign(1 << 17, 0);
    start_of.assign(q, 0);
    result.assign(q, '0');
    for (int i = 0; i < q; i++) {
        int d = parts[i].second - parts[i].first;
        start_of[i] = parts[i].first - 1;
        asked[d].push_back(i);
        while (d > 0 && !needed[d]) {
            needed[d] = 1;
            d ^= 1 << (31 - __builtin_clz(d));
        }
    }
    for (int s = 0; s < n; s++)
        if (row[s] == '1') level_bits[0][s >> 6] |= 1ULL << (s & 63);
    walk(0, 0);
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string row;
    cin >> n >> q >> row;
    vector<pair<int, int>> parts(q);
    for (auto& p : parts) cin >> p.first >> p.second;
    cout << topStones(n, row, parts) << '\n';
    return 0;
}
