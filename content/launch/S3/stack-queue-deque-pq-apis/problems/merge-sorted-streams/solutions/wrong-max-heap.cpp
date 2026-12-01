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

// Bug: priority_queue<Head> without greater<Head> is a MAX-heap, so top() is the LARGEST head.
// The merge then takes the biggest available value each time and the output is not sorted.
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
    priority_queue<Head> pq;
    for (int i = 0; i < m; i++)
        if (!lists[i].empty()) pq.push(Head(lists[i][0], i, 0));
    string out;
    while (!pq.empty()) {
        auto [v, i, j] = pq.top();
        pq.pop();                         // pop() returns void: top() was read first
        out += to_string(v);
        out += ' ';
        if (j + 1 < (int)lists[i].size()) pq.push(Head(lists[i][j + 1], i, j + 1));
    }
    out.back() = '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
