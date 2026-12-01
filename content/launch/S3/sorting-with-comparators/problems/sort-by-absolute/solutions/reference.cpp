#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 20];
static size_t len, pos;

long long nextLong() {
    while (pos < len && buf[pos] != '-' && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    bool neg = false;
    if (buf[pos] == '-') { neg = true; pos++; }
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return neg ? -value : value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextLong();
    vector<int> v;
    v.reserve(n);
    for (int i = 0; i < n; i++) {
        int value = (int)nextLong();
        v.push_back(value);   // viz: read
    }
    // The size is taken in long long: abs(-2147483648) does not fit in an int. Compare sizes with <,
    // and on equal sizes compare the values with <, which puts the negative one first. Both levels
    // use <, equal pairs return false both ways: a strict weak ordering.
    sort(v.begin(), v.end(), [](int a, int b) {
        long long sa = llabs((long long)a), sb = llabs((long long)b);
        if (sa != sb) return sa < sb;
        return a < b;
    });   // viz: sort
    string out;
    for (int x : v) {
        out += to_string(x);
        out += ' ';   // viz: emit
    }
    out.back() = '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
