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

// priority_queue is a MAX-heap by default. greater<T> turns it into a min-heap. A tuple
// (value, list, position) compares by value first, then list, then position, so the top is
// always the smallest head. Values fit in int (|v| <= 2 * 10^9 < 2^31).
typedef tuple<int, int, int> Head;

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int m = (int)nextInt();
    vector<vector<int>> lists(m);
    for (int i = 0; i < m; i++) {
        int L = (int)nextInt();
        lists[i].resize(L);
        for (int j = 0; j < L; j++) lists[i][j] = (int)nextInt();
    }
    priority_queue<Head, vector<Head>, greater<Head>> pq;
    for (int i = 0; i < m; i++)
        if (!lists[i].empty()) pq.push(Head(lists[i][0], i, 0));
    string out;
    while (!pq.empty()) {
        auto [v, i, j] = pq.top();
        pq.pop();                         // pop() returns void: top() was read first
        out += to_string(v);                                                   // viz: take
        out += ' ';
        if (j + 1 < (int)lists[i].size()) pq.push(Head(lists[i][j + 1], i, j + 1));   // viz: next
    }
    out.back() = '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
