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

int digits(const string& s, int from, int count) {
    int value = 0;
    for (int k = from; k < from + count; k++) value = value * 10 + (s[k] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = stoi(nextWord());
    vector<int> key(n);
    vector<string> line(n);
    for (int i = 0; i < n; i++) {
        string date = nextWord();
        string code = nextWord();
        line[i] = date + ' ' + code;
        // DD-MM-YYYY: day at 0, month at 3, year at 6. The key YYYYMMDD compares year first.
        key[i] = digits(date, 6, 4) * 10000 + digits(date, 3, 2) * 100 + digits(date, 0, 2);   // viz: parse
    }
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    // stable_sort keeps files with equal keys in input order; the comparator is strict (<).
    stable_sort(order.begin(), order.end(), [&](int i, int j) { return key[i] < key[j]; });   // viz: sort
    string out;
    for (int i : order) {
        out += line[i];
        out += '\n';   // viz: emit
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
