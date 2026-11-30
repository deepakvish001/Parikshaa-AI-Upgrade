#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

long long nextInt() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

// priority_queue<long long> is a MAX-heap by default, which is exactly what we need: top() is
// the heaviest block. pop() returns void, so top() is read first. Weights reach 10^12: long long.
int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextInt();
    vector<long long> w(n);
    for (int i = 0; i < n; i++) w[i] = nextInt();
    priority_queue<long long> pq(w.begin(), w.end());   // builds the heap in O(n)
    long long smashes = 0;
    while (pq.size() >= 2) {
        long long x = pq.top();
        pq.pop();
        long long y = pq.top();
        pq.pop();
        smashes++;                                                             // viz: smash
        if (x != y) pq.push(x - y);                                            // viz: back
    }
    long long last = pq.empty() ? 0 : pq.top();
    printf("%lld %lld\n", last, smashes);
    return 0;
}
