#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

char nextOp() {
    while (pos < len && (buf[pos] < 'A' || buf[pos] > 'Z')) pos++;
    return buf[pos++];
}

long long nextInt() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

// deque<int>: front(), back(), push and pop at both ends are all O(1). pop_front() returns void,
// so read front() first. k reaches 10^18: it is a long long, and only k % size moves are made,
// or size - (k % size) moves from the back to the front when that is shorter.
int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextInt(), q = (int)nextInt();
    deque<int> dq;
    for (int i = 0; i < n; i++) dq.push_back((int)nextInt());
    string out;
    for (int t = 0; t < q; t++) {
        char op = nextOp();
        if (op == 'R') {
            long long k = nextInt();
            if (!dq.empty()) {
                long long size = (long long)dq.size();
                long long m = k % size;                                        // viz: turn
                if (m <= size - m) {
                    for (long long j = 0; j < m; j++) {        // front to back, m times
                        dq.push_back(dq.front());
                        dq.pop_front();
                    }
                } else {
                    for (long long j = 0; j < size - m; j++) { // back to front: the shorter way
                        dq.push_front(dq.back());
                        dq.pop_back();
                    }
                }
            }
        } else if (op == 'A') {
            dq.push_back((int)nextInt());
        } else if (op == 'F') {
            out += dq.empty() ? string("EMPTY") : to_string(dq.front());       // viz: look
            out += '\n';
        } else {
            if (dq.empty()) {
                out += "EMPTY\n";                                              // viz: leave
            } else {
                int x = dq.front();
                dq.pop_front();
                out += to_string(x);                                           // viz: leave
                out += '\n';
            }
        }
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
