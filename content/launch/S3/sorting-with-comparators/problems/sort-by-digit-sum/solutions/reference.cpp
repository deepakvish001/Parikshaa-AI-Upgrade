#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

long long nextLong() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int digitSum(long long x) {
    int s = 0;
    while (x > 0) {
        s += (int)(x % 10);
        x /= 10;
    }
    return s;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextLong();
    // 1 pair per number: (digit sum, value). The digit sum is computed once, here, not inside the sort.
    vector<pair<int, long long>> rows;
    rows.reserve(n);
    for (int i = 0; i < n; i++) {
        long long value = nextLong();   // up to 10^18: needs 64 bits
        int key = digitSum(value);
        rows.push_back({key, value});   // viz: read
    }
    // pair's operator< compares .first, and .second only when the firsts are equal, each with <.
    // That is lexicographic order on 2 numbers: a strict weak ordering, so plain sort is safe.
    sort(rows.begin(), rows.end());   // viz: sort
    string out;
    for (const auto& [key, value] : rows) {
        out += to_string(value);
        out += ' ';   // viz: emit
    }
    out.back() = '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
