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
    vector<long long> l(n), r(n);
    vector<int> order;
    order.reserve(n);
    for (int i = 0; i < n; i++) {
        l[i] = nextLong();
        r[i] = nextLong();
        order.push_back(i);   // viz: read
    }
    // The comparator answers "must window a come before window b?". It only compares, never
    // subtracts, so no value can overflow, and it is strict: it returns false for a == b.
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (r[a] != r[b]) return r[a] < r[b];   // the earlier end first
        if (l[a] != l[b]) return l[a] > l[b];   // same end: the later start first
        return a < b;                           // same window: the smaller number first
    });   // viz: sort
    string out;
    for (int k = 0; k < n; k++) {
        if (k > 0) out += ' ';
        out += to_string(order[k] + 1);   // viz: emit
    }
    out += '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
