#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

string nextWord() {
    while (pos < len && buf[pos] <= ' ') pos++;
    size_t start = pos;
    while (pos < len && buf[pos] > ' ') pos++;
    return string(buf + start, pos - start);
}

long long nextLong() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

struct Team {
    string name;
    long long w, g;
};

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextLong();
    vector<Team> teams;
    teams.reserve(n);
    for (int i = 0; i < n; i++) {
        string name = nextWord();
        long long w = nextLong();
        long long g = nextLong();
        teams.push_back({name, w, g});   // viz: read
    }
    // w_a / g_a > w_b / g_b  <=>  w_a * g_b > w_b * g_a, because g_a and g_b are positive.
    // Each product is at most 10^18 and fits in long long. Every level uses a strict > or <.
    sort(teams.begin(), teams.end(), [](const Team& a, const Team& b) {
        long long left = a.w * b.g, right = b.w * a.g;
        if (left != right) return left > right;   // better ratio first
        if (a.g != b.g) return a.g > b.g;         // same ratio: more games first
        return a.name < b.name;                   // then the name
    });   // viz: sort
    string out;
    for (const Team& t : teams) {
        out += t.name;
        out += '\n';   // viz: emit
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
