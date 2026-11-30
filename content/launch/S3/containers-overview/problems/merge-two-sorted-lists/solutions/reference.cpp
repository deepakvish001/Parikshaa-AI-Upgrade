#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

// Reads one whole number, with an optional minus sign.
int nextInt() {
    while (pos < len && buf[pos] != '-' && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    bool negative = false;
    if (buf[pos] == '-') {
        negative = true;
        pos++;
    }
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return negative ? -value : value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt();
    int m = nextInt();
    // The sizes are known before the numbers, so each list is a vector of exactly that size:
    // 1 block of ints, O(1) a[i]. |v| <= 10^9 fits in int.
    vector<int> a(n), b(m);
    for (int& x : a) x = nextInt();
    for (int& x : b) x = nextInt();
    vector<int> merged;
    merged.reserve(n + m);
    int i = 0, j = 0;
    // Both lists are sorted, so the smallest number not yet taken is a[i] or b[j].
    while (i < n && j < m) {
        if (a[i] <= b[j]) {
            merged.push_back(a[i]);   // viz: take-a
            i++;
        } else {
            merged.push_back(b[j]);   // viz: take-b
            j++;
        }
    }
    // One list is used up; the rest of the other one is already in order.
    while (i < n) {
        merged.push_back(a[i]);   // viz: tail
        i++;
    }
    while (j < m) {
        merged.push_back(b[j]);   // viz: tail
        j++;
    }
    string out;
    for (int x : merged) out += to_string(x) + ' ';
    out.back() = '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
