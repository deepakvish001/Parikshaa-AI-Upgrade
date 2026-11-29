#include <bits/stdc++.h>
using namespace std;

// One tanker: a / b milligrams per litre, and its number in the input.
// a * o.b is at most 10^9 * 10^9 = 10^18, which fits in long long (about 9.2 * 10^18).
struct Frac {
    long long a, b;
    int id;
    bool operator<(const Frac& o) const {
        long long left = a * o.b, right = o.a * b;   // viz: cross
        if (left != right) return left < right;
        bool tie = id < o.id;   // viz: tie
        return tie;
    }
};

static char buf[1 << 25];
static size_t len, pos;

long long nextLong() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextLong();
    vector<Frac> f(n);
    for (int k = 0; k < n; k++) {
        long long a = nextLong();
        long long b = nextLong();
        f[k] = {a, b, k + 1};
    }
    sort(f.begin(), f.end());
    string out;
    for (int k = 0; k < n; k++) {
        if (k > 0) out += ' ';
        out += to_string(f[k].id);   // viz: emit
    }
    out += '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
