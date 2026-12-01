#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

int nextInt() {
    while (pos < len && buf[pos] != '-' && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    bool neg = false;
    if (buf[pos] == '-') neg = true, pos++;
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return neg ? -value : value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt();
    vector<int> a(n);
    for (int i = 0; i < n; i++) a[i] = nextInt();
    // Strict "x before y when x < y": small to big. The positions are all different, so the
    // sorted order is unique.
    sort(a.begin(), a.end(), [](int x, int y) { return x < y; });   // viz: sort
    // A gap can be 4 * 10^9, more than an int holds: cast to long long BEFORE subtracting.
    long long best = (long long)a[1] - a[0];   // viz: start
    vector<int> pairs;
    for (int i = 0; i + 1 < n; i++) {
        long long gap = (long long)a[i + 1] - a[i];   // viz: gap
        if (gap < best) {
            best = gap;
            pairs.assign(1, i);   // viz: new
        } else if (gap == best) {
            pairs.push_back(i);   // viz: tie
        }
    }
    string out = to_string(best) + ' ' + to_string(pairs.size()) + '\n';
    for (int i : pairs) {
        out += to_string(a[i]);
        out += ' ';
        out += to_string(a[i + 1]);
        out += '\n';
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
