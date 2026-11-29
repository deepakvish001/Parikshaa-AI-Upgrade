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

// Bug: when a value leaves the window it calls w.erase(y), which removes EVERY copy of y. If
// the window still holds another copy of y, that copy is lost and max or min can be wrong.
int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextInt(), k = (int)nextInt();
    vector<int> a(n);
    for (int i = 0; i < n; i++) a[i] = (int)nextInt();
    multiset<int> w;
    string out;
    for (int i = 0; i < n; i++) {
        if (i >= k) {
            w.erase(a[i - k]);
        }
        w.insert(a[i]);
        if (i >= k - 1) {
            long long spread = (long long)*w.rbegin() - *w.begin();
            out += to_string(spread);
            out += (i == n - 1 ? '\n' : ' ');
        }
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
