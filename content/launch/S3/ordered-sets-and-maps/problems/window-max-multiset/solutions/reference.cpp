#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

long long nextInt() {
    while (pos < len && buf[pos] != '-' && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    bool neg = buf[pos] == '-';
    if (neg) pos++;
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return neg ? -value : value;
}

// multiset<int> holds the k values of the window, copies included, in sorted order: *begin() is
// the smallest and *rbegin() the largest. When a value leaves, erase(find(y)) removes exactly 1
// copy (erase(y) would remove them all). max - min can reach 4 * 10^9, so it is a long long.
int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextInt(), k = (int)nextInt();
    vector<int> a(n);
    for (int i = 0; i < n; i++) a[i] = (int)nextInt();
    multiset<int> w;
    string out;
    for (int i = 0; i < n; i++) {
        if (i >= k) {
            w.erase(w.find(a[i - k]));                                         // viz: leave
        }
        w.insert(a[i]);
        if (i >= k - 1) {
            long long spread = (long long)*w.rbegin() - *w.begin();
            out += to_string(spread);                                          // viz: spread
            out += (i == n - 1 ? '\n' : ' ');
        }
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
