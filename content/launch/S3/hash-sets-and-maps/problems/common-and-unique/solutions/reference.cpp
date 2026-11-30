#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

int nextInt() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int x = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') x = x * 10 + (buf[pos++] - '0');
    return x;
}

void putInt(string& out, int x) {
    char d[12];
    int k = 0;
    do { d[k++] = char('0' + x % 10); x /= 10; } while (x);
    while (k) out += d[--k];
}

void addLine(string& out, const vector<int>& ids) {
    putInt(out, (int)ids.size());
    for (int x : ids) {
        out += ' ';
        putInt(out, x);
    }
    out += '\n';
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt(), m = nextInt();
    // A set keeps each id once, so repeats disappear here.
    unordered_set<int> sa, sb;
    sa.reserve(2 * n);
    sb.reserve(2 * m);
    for (int i = 0; i < n; i++) sa.insert(nextInt());
    for (int i = 0; i < m; i++) sb.insert(nextInt());
    vector<int> both, onlyA, onlyB;
    for (int x : sa) {
        if (sb.count(x)) both.push_back(x);   // viz: both
        else onlyA.push_back(x);   // viz: only-a
    }
    for (int x : sb) {
        if (!sa.count(x)) onlyB.push_back(x);   // viz: only-b
    }
    // An unordered_set has no order we can rely on: sort before printing.
    string out;
    out.reserve(12 * (both.size() + onlyA.size() + onlyB.size() + 3));
    for (vector<int>* ids : {&both, &onlyA, &onlyB}) {
        sort(ids->begin(), ids->end());
        addLine(out, *ids);   // viz: line
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
