#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

// Reads one whole number (all numbers here are positive).
int nextInt() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int q = nextInt();
    // The line is a vector. insert(begin() + i, x) moves every item from index i one slot right,
    // so 1 insert costs O(size). q <= 5 * 10^4, so even q^2 / 2 moves is about 1.25 * 10^9 ints,
    // copied as 1 block per insert: well inside the limit.
    vector<int> line;
    line.reserve(q);
    for (int i = 0; i < q; i++) {
        int p = nextInt();
        int x = nextInt();
        line.insert(line.begin() + (p - 1), x);   // viz: ins
    }
    string out;
    for (int x : line) {
        out += to_string(x) + ' ';   // viz: emit
    }
    out.back() = '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
