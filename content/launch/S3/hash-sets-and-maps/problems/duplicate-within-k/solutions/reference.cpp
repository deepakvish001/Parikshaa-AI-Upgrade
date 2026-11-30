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
    // last[v] = the index of the most recent scan of pass v, before the current one.
    unordered_map<int, int> last;
    last.reserve(2 * n + 16);
    for (int j = 0; j < n; j++) {
        auto it = last.find(a[j]);   // a read: find, never last[a[j]]
        if (it != last.end() && j - it->second <= k) {
            printf("YES\n%d %d\n", it->second + 1, j + 1);   // viz: found
            return 0;
        }
        last[a[j]] = j;   // viz: store
    }
    printf("NO\n");
    return 0;
}
