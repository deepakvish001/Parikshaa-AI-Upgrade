#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

int nextInt() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt();
    vector<int> a(2 * n);
    for (int& x : a) x = nextInt();
    // Strict small-to-big order; then a[0] is the shortest job and a[2n - 1] the longest.
    sort(a.begin(), a.end(), [](int x, int y) { return x < y; });   // viz: sort
    long long best = 0;
    for (int i = 0; i < n; i++) {
        // 2 times of up to 2 * 10^9 add up to 4 * 10^9: widen to long long BEFORE adding.
        long long s = (long long)a[i] + a[2 * n - 1 - i];   // viz: pair
        if (s > best) {
            best = s;   // viz: better
        }
    }
    printf("%lld\n", best);
    return 0;
}
