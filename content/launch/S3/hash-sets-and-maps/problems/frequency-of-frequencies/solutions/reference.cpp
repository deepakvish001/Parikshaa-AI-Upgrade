#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 20];
static size_t len, pos;

int nextInt() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt();
    // Level 1: id -> how many times it was issued.
    unordered_map<int, int> cnt;
    cnt.reserve(2 * n + 16);
    for (int i = 0; i < n; i++) cnt[nextInt()]++;
    // Level 2: count -> how many different ids have it. std::map keeps its keys sorted.
    map<int, int> fof;
    for (const auto& [id, c] : cnt) {
        fof[c]++;   // viz: tally
    }
    string out;
    for (const auto& [c, m] : fof) {
        out += to_string(c) + ' ' + to_string(m) + '\n';   // viz: emit
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
