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
    int r = nextInt();
    // cols[j] is column j of the old sheet, which becomes row j of the new one.
    // Each inner vector grows with push_back, so it can have its own length.
    vector<vector<int>> cols;
    for (int i = 0; i < r; i++) {
        int length = nextInt();
        for (int j = 0; j < length; j++) {
            int x = nextInt();
            if (j == (int)cols.size()) {
                cols.emplace_back();   // viz: grow
            }
            cols[j].push_back(x);   // viz: place
        }
    }
    string out;
    for (const vector<int>& col : cols) {
        for (size_t t = 0; t < col.size(); t++) {
            if (t > 0) out += ' ';
            out += to_string(col[t]);
        }
        out += '\n';   // viz: emit
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
