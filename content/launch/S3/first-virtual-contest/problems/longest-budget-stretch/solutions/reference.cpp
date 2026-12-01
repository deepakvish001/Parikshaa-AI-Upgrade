#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 25];
static size_t len, pos;

long long nextLong() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int t = (int)nextLong();
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n = (int)nextLong();
        long long B = nextLong();   // up to 10^14: needs 64 bits
        vector<long long> a(n);
        for (int i = 0; i < n; i++) a[i] = nextLong();
        int left = 0, best = 0, cnt = 0;
        long long s = 0;   // the window sum can pass 2^31 long before it passes B
        for (int right = 0; right < n; right++) {
            s += a[right];
            while (s > B) {
                s -= a[left];
                left++;   // viz: shrink
            }
            int length = right - left + 1;
            if (length > best) {
                best = length;
                cnt = 1;   // viz: best
            } else if (length == best && length > 0) {
                cnt++;   // viz: tie
            }
        }
        out += to_string(best) + " " + to_string(cnt) + "\n";   // viz: answer
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
