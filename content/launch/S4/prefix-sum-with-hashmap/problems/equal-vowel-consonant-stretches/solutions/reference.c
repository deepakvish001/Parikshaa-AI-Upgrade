#include <stdio.h>

/* The balance (vowels minus consonants) of a prefix is always between -n and n, so a plain
   array with an offset of n can count the prefixes, no hash map needed. */
static char s[200005];
static long long cnt[400003];

int main(void) {
    int n;
    if (scanf("%d %200004s", &n, s) != 2) return 0;
    int off = n;
    cnt[off + 0] = 1; /* the empty prefix has balance 0 */
    int bal = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        char ch = s[i];
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
            bal += 1;
        } else {
            bal -= 1;
        }
        /* each earlier prefix with the same balance starts 1 smooth chunk ending at i */
        total += cnt[off + bal];
        cnt[off + bal] += 1;
    }
    printf("%lld\n", total);
    return 0;
}
