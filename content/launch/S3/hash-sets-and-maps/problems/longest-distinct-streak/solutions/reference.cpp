#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 22];
static size_t len, pos;

long long nextLong() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextLong();
    vector<int> a(n);
    for (int i = 0; i < n; i++) a[i] = (int)nextLong();
    unordered_map<int, int> last;   // song -> the last position where it was played
    last.reserve(2 * n);
    int left = 0, best = 0, start = 0;
    for (int right = 0; right < n; right++) {
        int x = a[right];
        auto it = last.find(x);   // read with find: last[x] would insert a 0 for a new song
        if (it != last.end() && it->second >= left) {
            left = it->second + 1;   // viz: jump
        }
        last[x] = right;   // viz: save
        if (right - left + 1 > best) {
            best = right - left + 1;
            start = left;   // viz: best
        }
    }
    printf("%d %d\n", best, start + 1);
    return 0;
}
