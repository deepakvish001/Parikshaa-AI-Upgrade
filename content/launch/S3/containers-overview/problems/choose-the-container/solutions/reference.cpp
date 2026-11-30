#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 22];
static size_t len, pos;

void skipSpaces() {
    while (pos < len && (buf[pos] == ' ' || buf[pos] == '\n' || buf[pos] == '\r')) pos++;
}

int nextInt() {
    skipSpaces();
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

// Reads 1 operation name and returns its 2nd letter: 'f' (pf, of), 'b' (pb, ob) or 'e' (get),
// together with its 1st letter in first.
pair<char, char> nextOp() {
    skipSpaces();
    char a = buf[pos], b = buf[pos + 1];
    while (pos < len && buf[pos] > ' ') pos++;
    return {a, b};
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int q = nextInt();
    // deque: push_front, push_back, pop_front, pop_back and d[i] are all O(1).
    // A vector would make push_front O(size); a list would make d[i] O(size).
    deque<int> d;
    string out;
    for (int k = 0; k < q; k++) {
        auto [a, b] = nextOp();
        if (a == 'p' && b == 'f') {
            int x = nextInt();
            d.push_front(x);   // viz: pf
        } else if (a == 'p') {
            int x = nextInt();
            d.push_back(x);   // viz: pb
        } else if (a == 'g') {
            int i = nextInt();
            out += to_string(d[i - 1]);   // viz: get
            out += '\n';
        } else if (b == 'f') {
            d.pop_front();   // viz: of
        } else {
            d.pop_back();   // viz: ob
        }
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
