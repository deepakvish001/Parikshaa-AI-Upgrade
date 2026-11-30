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

// Bug (speed): makes all k moves, 1 by 1, without reducing k mod the size. Each move is O(1),
// but a single rotation can ask for 10^18 moves, so the program never finishes.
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
                for (long long j = 0; j < k; j++) {
                    dq.push_back(dq.front());
                    dq.pop_front();
                }
            }
        } else if (op == 'A') {
            dq.push_back((int)nextInt());
        } else if (op == 'F') {
            out += dq.empty() ? string("EMPTY") : to_string(dq.front());
            out += '\n';
        } else {
            if (dq.empty()) {
                out += "EMPTY\n";
            } else {
                int x = dq.front();
                dq.pop_front();
                out += to_string(x);
                out += '\n';
            }
        }
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
