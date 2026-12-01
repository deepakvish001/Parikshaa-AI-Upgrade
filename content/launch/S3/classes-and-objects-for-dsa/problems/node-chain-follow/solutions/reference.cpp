#include <bits/stdc++.h>
using namespace std;

// One clue card: the number written on it and the card to go to next (0 = the hunt ends).
// The link is an index into the array, not a pointer: nodes[next] is the next card.
struct Node {
    int value;
    int next;
};

static char buf[1 << 22];
static size_t len, pos;

int nextInt() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt();
    int h = nextInt();
    vector<Node> nodes(n + 1);   // slot 0 stays empty, so card i lives at nodes[i]
    for (int i = 1; i <= n; i++) {
        int value = nextInt();
        int next = nextInt();
        nodes[i] = {value, next};
    }
    string out;
    int cur = h;   // viz: start
    while (cur != 0) {
        const Node& node = nodes[cur];   // a reference: no copy of the card
        if (!out.empty()) out += ' ';
        out += to_string(node.value);   // viz: visit
        cur = node.next;   // viz: step
    }
    out += '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
