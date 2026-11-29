#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

void skipSpaces() {
    while (pos < len && (buf[pos] == ' ' || buf[pos] == '\n' || buf[pos] == '\r' || buf[pos] == '\t')) pos++;
}

long long nextLong() {
    skipSpaces();
    bool neg = false;
    if (pos < len && buf[pos] == '-') { neg = true; pos++; }
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return neg ? -value : value;
}

string nextWord() {
    skipSpaces();
    size_t start = pos;
    while (pos < len && buf[pos] > ' ') pos++;
    return string(buf + start, pos - start);
}

struct Event {
    int start, end;
    string name;
};

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextLong();
    vector<Event> ev;
    ev.reserve(n);
    for (int i = 0; i < n; i++) {
        int start = (int)nextLong();
        int end = (int)nextLong();
        string name = nextWord();
        ev.push_back({start, end, name});   // viz: read
    }
    // The comparator asks "does a go strictly before b?". Each level uses <, never <=, and moves to the
    // next level only on equality, so it is a strict weak ordering. The length end - start can reach
    // 4 * 10^9, so it is computed in long long.
    sort(ev.begin(), ev.end(), [](const Event& a, const Event& b) {
        if (a.start != b.start) return a.start < b.start;
        long long la = (long long)a.end - a.start, lb = (long long)b.end - b.start;
        if (la != lb) return la < lb;
        return a.name < b.name;
    });   // viz: sort
    string out;
    for (const Event& e : ev) {
        out += e.name;
        out += '\n';   // viz: emit
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
