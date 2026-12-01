#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 20];
static size_t len, pos;

int nextInt() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt(), k = nextInt();
    vector<int> a(n);
    for (int i = 0; i < n; i++) a[i] = nextInt();
    unordered_map<int, int> cnt;
    cnt.reserve(2 * k + 16);
    string out;
    for (int i = 0; i < n; i++) {
        cnt[a[i]]++;   // a write: a missing key starts at 0, which is what we want
        if (i >= k) {
            // Reading: find, never cnt[y], so we never create a key by looking at it.
            auto it = cnt.find(a[i - k]);
            if (--it->second == 0) {
                cnt.erase(it);   // viz: drop
            }
        }
        if (i >= k - 1) {
            out += to_string(cnt.size());   // viz: answer
            out += (i == n - 1 ? '\n' : ' ');
        }
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
