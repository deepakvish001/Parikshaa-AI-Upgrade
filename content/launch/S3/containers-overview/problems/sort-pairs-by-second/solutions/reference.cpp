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
    int n = nextInt();
    // pair<int, int> compares .first, and only on a tie .second. We want the day first and the
    // order number second, so we store (b, a): the default sort then is exactly our rule.
    vector<pair<int, int>> orders(n);
    for (int i = 0; i < n; i++) {
        int a = nextInt();
        int b = nextInt();
        orders[i] = {b, a};   // viz: read
    }
    sort(orders.begin(), orders.end());   // viz: sort
    string out;
    for (const auto& [b, a] : orders) {
        out += to_string(a) + ' ' + to_string(b) + '\n';   // viz: emit
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
