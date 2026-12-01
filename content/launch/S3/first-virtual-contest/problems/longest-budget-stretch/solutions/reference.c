#include <stdio.h>
#include <stdlib.h>

/* Two pointers over a window whose sum stays at most B. Sums and B are long long. */
static long long a[200005];

static long long read_ll(void) {
    int c = getchar();
    while (c != EOF && (c < '0' || c > '9')) c = getchar();
    long long x = 0;
    while (c >= '0' && c <= '9') {
        x = x * 10 + (c - '0');
        c = getchar();
    }
    return x;
}

int main(void) {
    int t = (int)read_ll();
    char *out = malloc((size_t)t * 24 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n = (int)read_ll();
        long long B = read_ll();
        for (int i = 0; i < n; i++) a[i] = read_ll();
        int left = 0, best = 0, cnt = 0;
        long long s = 0;
        for (int right = 0; right < n; right++) {
            s += a[right];
            while (s > B) s -= a[left++];
            int length = right - left + 1;
            if (length > best) {
                best = length;
                cnt = 1;
            } else if (length == best && length > 0) {
                cnt++;
            }
        }
        pos += (size_t)sprintf(out + pos, "%d %d\n", best, cnt);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
