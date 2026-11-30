#include <bits/stdc++.h>
using namespace std;

// One route of the plan. |w| <= 2 * 10^9 fits in int (the limit is 2147483647),
// and operator< only compares, it never subtracts, so nothing can overflow.
struct Edge {
    int u, v, w;
    bool operator<(const Edge& o) const {
        if (w != o.w) return w < o.w;   // first by cost
        if (u != o.u) return u < o.u;   // then by u
        return v < o.v;                 // then by v
    }
};

static char buf[1 << 25];
static size_t len, pos;

// Reads one whole number, with an optional minus sign.
int nextInt() {
    while (pos < len && buf[pos] != '-' && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    bool negative = false;
    if (buf[pos] == '-') {
        negative = true;
        pos++;
    }
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return negative ? -value : value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int m = nextInt();
    vector<Edge> edges(m);
    for (int i = 0; i < m; i++) {
        int u = nextInt();
        int v = nextInt();
        int w = nextInt();
        edges[i] = {u, v, w};   // viz: read
    }
    sort(edges.begin(), edges.end());   // viz: sort
    string out;
    for (const Edge& e : edges) {
        out += to_string(e.u) + ' ' + to_string(e.v) + ' ' + to_string(e.w) + '\n';   // viz: emit
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
