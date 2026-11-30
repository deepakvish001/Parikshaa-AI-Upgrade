#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

// Reads one whole number (all numbers here are positive).
int nextInt() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt();
    // 1 run = pair (value, count). Runs only ever grow at the end, so a vector fits:
    // back() reads the last run in O(1), push_back adds a new run in amortised O(1).
    vector<pair<int, int>> runs;
    for (int i = 0; i < n; i++) {
        int v = nextInt();
        if (!runs.empty() && runs.back().first == v) {
            runs.back().second++;   // viz: grow
        } else {
            runs.push_back({v, 1});   // viz: new
        }
    }
    string values, counts;
    for (const auto& [value, count] : runs) {
        values += to_string(value) + ' ';
        counts += to_string(count) + ' ';
    }
    values.back() = '\n';
    counts.back() = '\n';
    fwrite(values.data(), 1, values.size(), stdout);
    fwrite(counts.data(), 1, counts.size(), stdout);
    return 0;
}
