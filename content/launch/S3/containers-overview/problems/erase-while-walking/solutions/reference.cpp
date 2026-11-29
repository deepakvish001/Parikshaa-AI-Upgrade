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

void show(const vector<int>& v, string& out) {
    if (v.empty()) out += "EMPTY";
    for (size_t i = 0; i < v.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(v[i]);
    }
    out += '\n';
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt();
    int d = nextInt();
    vector<int> v(n);
    for (int& x : v) x = nextInt();
    // Erase-remove: remove_if moves every kept item forward in 1 pass and returns where the
    // kept part ends; erase then cuts off the tail once. O(n) in all. Calling v.erase(it) for
    // each item would shift the whole rest of the vector every time: O(n) per erase.
    auto keptEnd = remove_if(v.begin(), v.end(), [d](int x) { return x % d == 0; });
    int removed = (int)(v.end() - keptEnd);
    v.erase(keptEnd, v.end());   // viz: filter
    string out;
    out += to_string(removed) + '\n';   // viz: emit
    show(v, out);   // viz: emit
    // int& x is a reference to the item inside the vector, so x *= 2 changes the vector.
    for (int& x : v) {
        if (x % 2 == 0) {
            x *= 2;   // viz: double
        }
    }
    show(v, out);   // viz: emit
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
