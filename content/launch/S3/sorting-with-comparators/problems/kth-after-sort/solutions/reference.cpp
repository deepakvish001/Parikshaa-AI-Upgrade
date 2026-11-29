#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

int nextInt() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt(), q = nextInt();
    vector<int> prices(n);
    for (int i = 0; i < n; i++) prices[i] = nextInt();
    // The comparator says "a goes before b when a < b": cheap first. It is strict (equal prices
    // give false both ways), which is what sort needs. It is the same as the default operator<.
    sort(prices.begin(), prices.end(), [](int a, int b) { return a < b; });   // viz: sort
    string out;
    for (int i = 0; i < q; i++) {
        int k = nextInt();
        out += to_string(prices[k - 1]);   // viz: answer
        out += '\n';
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
