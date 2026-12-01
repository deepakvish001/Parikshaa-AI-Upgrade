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
    vector<int> bal(n);
    for (int i = 0; i < n; i++) bal[i] = nextInt();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);   // viz: start
    // [&] lets the lambda read bal. Lower balance first; for equal balances the smaller position
    // first. No 2 positions are equal, so the rule is strict and the order is fully fixed, even
    // though sort itself is not stable.
    auto before = [&](int i, int j) {
        if (bal[i] != bal[j]) return bal[i] < bal[j];
        return i < j;
    };
    sort(order.begin(), order.end(), before);   // viz: sort
    string out;
    for (int i : order) {
        out += to_string(i + 1);   // viz: emit
        out += ' ';
    }
    out.back() = '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
