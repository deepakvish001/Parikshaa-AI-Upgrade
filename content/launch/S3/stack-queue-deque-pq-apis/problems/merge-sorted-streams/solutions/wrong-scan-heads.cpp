#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

long long nextInt() {
    while (pos < len && buf[pos] != '-' && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    bool neg = buf[pos] == '-';
    if (neg) pos++;
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return neg ? -value : value;
}

// Bug (speed): no heap. For every value printed it scans the heads of all m lists to find the
// smallest one. Each answer is right, but that is N * m head checks: 10^10 when m = N = 10^5.
int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int m = (int)nextInt();
    vector<vector<int>> lists(m);
    long long total = 0;
    for (int i = 0; i < m; i++) {
        int L = (int)nextInt();
        lists[i].resize(L);
        for (int j = 0; j < L; j++) lists[i][j] = (int)nextInt();
        total += L;
    }
    vector<int> at(m, 0);
    string out;
    for (long long t = 0; t < total; t++) {
        int best = -1;
        for (int i = 0; i < m; i++)
            if (at[i] < (int)lists[i].size() && (best < 0 || lists[i][at[i]] < lists[best][at[best]])) best = i;
        out += to_string(lists[best][at[best]++]);
        out += ' ';
    }
    out.back() = '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
