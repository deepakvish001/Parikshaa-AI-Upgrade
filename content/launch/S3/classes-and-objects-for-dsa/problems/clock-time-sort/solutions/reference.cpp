#include <bits/stdc++.h>
using namespace std;

// One time of the day, parsed once into seconds since midnight (0 .. 86399).
// Comparing 2 times is then comparing 2 ints.
struct Time {
    int sec;
    Time(int h, int m, int s) : sec(h * 3600 + m * 60 + s) {}
    bool operator<(const Time& o) const { return sec < o.sec; }
    // HH:MM:SS with leading zeros.
    void write(string& out) const {
        int parts[3] = {sec / 3600, sec / 60 % 60, sec % 60};
        for (int k = 0; k < 3; k++) {
            if (k > 0) out += ':';
            out += char('0' + parts[k] / 10);
            out += char('0' + parts[k] % 10);
        }
        out += '\n';
    }
};

static char buf[1 << 22];
static size_t len, pos;

// Reads the next whole number and skips the ':' or the newline after it.
int nextInt() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt();
    vector<Time> times;
    times.reserve(n);
    for (int i = 0; i < n; i++) {
        int h = nextInt();
        int m = nextInt();
        int s = nextInt();
        times.emplace_back(h, m, s);   // viz: parse
    }
    sort(times.begin(), times.end());   // viz: sort
    string out;
    out.reserve((size_t)n * 9);
    for (const Time& t : times) {
        t.write(out);   // viz: emit
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
