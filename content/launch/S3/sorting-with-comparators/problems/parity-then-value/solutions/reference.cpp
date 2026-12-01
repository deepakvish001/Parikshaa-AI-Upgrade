#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

long long nextLong() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9') && buf[pos] != '-') pos++;
    bool neg = false;
    if (buf[pos] == '-') { neg = true; pos++; }
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return neg ? -value : value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextLong();
    vector<long long> vals;
    vals.reserve(n);
    for (int i = 0; i < n; i++) {
        long long x = nextLong();
        vals.push_back(x);   // viz: read
    }
    // x % 2 is -1 for a negative odd x in C++, so test "!= 0", never "== 1".
    sort(vals.begin(), vals.end(), [](long long x, long long y) {
        bool ox = x % 2 != 0, oy = y % 2 != 0;
        if (ox != oy) return !ox;   // an even number before an odd one
        if (!ox) return x < y;      // 2 evens: small first
        return x > y;               // 2 odds: big first
    });   // viz: sort
    string out;
    for (int k = 0; k < n; k++) {
        if (k > 0) out += ' ';
        out += to_string(vals[k]);   // viz: emit
    }
    out += '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
