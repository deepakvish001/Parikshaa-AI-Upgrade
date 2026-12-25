#include <bits/stdc++.h>
using namespace std;

// Count tickets 1..n from which a positive multiple of k can be kept.
long long countLucky(long long n, int k) {
    int full = (1 << k) - 1;
    vector<int> ids(1 << k, -1), masks = {0};
    ids[0] = 0;
    vector<array<int, 10>> moves;
    for (size_t i = 0; i < masks.size(); i++) {
        int mask = masks[i], tens = 0;
        for (int r = 0; r < k; r++)
            if (mask >> r & 1) tens |= 1 << (10 * r % k);
        array<int, 10> row;
        for (int d = 0; d < 10; d++) {
            int shift = d % k;
            int grown = mask | (((tens << shift) | (tens >> (k - shift))) & full);
            if (d) grown |= 1 << shift;
            if (grown & 1) {
                row[d] = -1;
                continue;
            }
            if (ids[grown] < 0) {
                ids[grown] = masks.size();
                masks.push_back(grown);
            }
            row[d] = ids[grown];
        }
        moves.push_back(row);
    }
    vector<long long> loose(masks.size(), 0);
    int tight = 0;
    for (char ch : to_string(n)) {
        vector<long long> after(masks.size(), 0);
        for (size_t s = 0; s < masks.size(); s++)
            if (loose[s])
                for (int to : moves[s])
                    if (to >= 0) after[to] += loose[s];
        if (tight >= 0) {
            for (int d = 0; d < ch - '0'; d++)
                if (moves[tight][d] >= 0) after[moves[tight][d]]++;
            tight = moves[tight][ch - '0'];
        }
        loose = after;  // viz: digit
    }
    long long losers = tight >= 0;
    for (long long ways : loose) losers += ways;
    return n + 1 - losers;
}

int main() {
    long long n;
    int k;
    cin >> n >> k;
    cout << countLucky(n, k) << '\n';
    return 0;
}
