#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
static const u64 MD = (1ULL << 61) - 1;
static u64 mulmod(u64 a, u64 b) {
    __uint128_t r = (__uint128_t)a * b;
    u64 x = (u64)(r & MD) + (u64)(r >> 61);
    return x >= MD ? x - MD : x;
}

// Return the number of ordered pairs of different strips that work.
long long countPairs(const string& ring, const vector<string>& strips) {
    const u64 base = 131542;
    int size = ring.size();
    vector<int> fail(size, 0);
    for (int i = 1, k = 0; i < size; i++) {
        while (k && ring[i] != ring[k]) k = fail[k - 1];
        if (ring[i] == ring[k]) k++;
        fail[i] = k;
    }
    int period = size - fail[size - 1];
    if (size % period) period = size;
    map<pair<int, u64>, long long> found;
    set<int> lengths;
    for (const string& word : strips) {
        u64 h = 0;
        for (char ch : word) h = (mulmod(h, base) + ch) % MD;
        found[{(int)word.size(), h}]++;
        lengths.insert(word.size());
    }
    vector<int> useful;
    for (int l : lengths)
        if (lengths.count(size - l)) useful.push_back(l);
    vector<u64> prefix(2 * size + 1, 0), power(2 * size + 1, 1);
    for (int i = 0; i < 2 * size; i++) {
        prefix[i + 1] = (mulmod(prefix[i], base) + ring[i % size]) % MD;
        power[i + 1] = mulmod(power[i], base);
    }
    auto piece = [&](int start, int length) {
        return make_pair(length, (prefix[start + length] + MD - mulmod(prefix[start], power[length])) % MD);
    };
    long long total = 0;
    for (int turn = 0; turn < period; turn++) {
        for (int l : useful) {
            auto left = piece(turn, l), right = piece(turn + l, size - l);
            auto x = found.find(left), y = found.find(right);
            long long a = x == found.end() ? 0 : x->second;
            total += a * (y == found.end() ? 0 : y->second);  // viz: cut
            if (left == right) total -= a;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string ring;
    int n;
    cin >> ring >> n;
    vector<string> strips(n);
    for (auto& word : strips) cin >> word;
    cout << countPairs(ring, strips) << '\n';
    return 0;
}
