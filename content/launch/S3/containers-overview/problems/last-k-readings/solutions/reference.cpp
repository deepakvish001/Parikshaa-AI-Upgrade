#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 22];
static size_t len, pos;

// Reads one whole number (no minus sign in this problem).
int nextInt() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt();
    int k = nextInt();
    // deque: push_back and pop_front are both O(1). A vector would need erase(begin()), which is O(k).
    deque<int> window;
    // Up to 10^5 readings of 10^9 each: 10^14, far past the int limit 2147483647. So long long.
    long long total = 0;
    string out;
    for (int i = 0; i < n; i++) {
        int x = nextInt();
        window.push_back(x);
        total += x;   // viz: push
        if ((int)window.size() > k) {
            int old = window.front();
            window.pop_front();
            total -= old;   // viz: pop
        }
        out += to_string(total);   // viz: emit
        out += '\n';
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
