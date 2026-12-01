#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 25];
static size_t len, pos;

long long nextLong() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int t = (int)nextLong();
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n = (int)nextLong(), k = (int)nextLong();
        vector<long long> a(n);
        for (int i = 0; i < n; i++) a[i] = nextLong();
        // priority_queue is a max-heap by default: top() is the highest price.
        priority_queue<long long> pq(a.begin(), a.end());
        for (int j = 0; j < k; j++) {
            long long x = pq.top();
            pq.pop();
            long long y = x / 2;
            pq.push(y);   // viz: halve
        }
        long long total = 0;   // up to 10^5 * 10^9 = 10^14: needs 64 bits
        while (!pq.empty()) {
            total += pq.top();
            pq.pop();
        }
        out += to_string(total);   // viz: total
        out += '\n';
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
