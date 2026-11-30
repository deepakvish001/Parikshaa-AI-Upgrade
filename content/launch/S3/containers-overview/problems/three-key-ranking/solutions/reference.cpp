#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 22];
static size_t len, pos;

void skipSpaces() {
    while (pos < len && (buf[pos] == ' ' || buf[pos] == '\n' || buf[pos] == '\r' || buf[pos] == '\t')) pos++;
}

int nextInt() {
    skipSpaces();
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

string nextWord() {
    skipSpaces();
    size_t start = pos;
    while (pos < len && buf[pos] > ' ') pos++;
    return string(buf + start, pos - start);
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt();
    // tuple's operator< compares the 1st field, then the 2nd, then the 3rd. Storing -solved
    // turns "more solved first" into "smaller first", so plain sort() gives the ranking.
    vector<tuple<int, int, string>> rows;
    rows.reserve(n);
    for (int i = 0; i < n; i++) {
        int solved = nextInt();
        int penalty = nextInt();
        string name = nextWord();
        rows.emplace_back(-solved, penalty, name);   // viz: read
    }
    sort(rows.begin(), rows.end());   // viz: sort
    string out;
    for (const auto& [neg, penalty, name] : rows) {
        out += name;
        out += '\n';   // viz: emit
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
