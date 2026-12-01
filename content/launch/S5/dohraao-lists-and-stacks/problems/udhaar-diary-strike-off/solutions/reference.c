#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so the references build a small one: open addressing on 64-bit keys.
   Each key is a prefix sum; the value is its index in pre[]; deleted cells are marked. */
#define EMPTY 0
#define USED 1
#define GONE 2

static long long *hkey;
static int *hval;
static char *hstate;
static int hcap;

static unsigned long long mix(long long k) {
    unsigned long long x = (unsigned long long)k;
    x ^= x >> 33;
    x *= 0xff51afd7ed558ccdULL;
    x ^= x >> 33;
    return x;
}

static int hfind(long long k) { /* index of the cell holding k, or -1 */
    int i = (int)(mix(k) & (unsigned long long)(hcap - 1));
    while (hstate[i] != EMPTY) {
        if (hstate[i] == USED && hkey[i] == k) return i;
        i = (i + 1) & (hcap - 1);
    }
    return -1;
}

static void hput(long long k, int v) {
    int i = (int)(mix(k) & (unsigned long long)(hcap - 1));
    while (hstate[i] == USED) i = (i + 1) & (hcap - 1);
    hstate[i] = USED;
    hkey[i] = k;
    hval[i] = v;
}

/* Returns the number of strike-offs; kept[0..*kept_size) gets the amounts left on the page. */
int strike_off(const int *a, int n, int *kept, int *kept_size) {
    hcap = 1;
    while (hcap < 4 * (n + 1)) hcap <<= 1;
    hkey = malloc(sizeof(long long) * hcap);
    hval = malloc(sizeof(int) * hcap);
    hstate = calloc(hcap, 1);
    long long *pre = malloc(sizeof(long long) * (n + 1));
    int size = 0, strikes = 0;
    pre[0] = 0;
    hput(0, 0);
    for (int i = 0; i < n; i++) {
        long long p = pre[size] + a[i];
        int cell = hfind(p);
        if (cell >= 0) {
            int t = hval[cell];
            while (size > t) {
                hstate[hfind(pre[size])] = GONE;
                size--;
            }
            strikes++;
        } else {
            kept[size] = a[i];
            size++;
            pre[size] = p;
            hput(p, size);
        }
    }
    *kept_size = size;
    free(hkey);
    free(hval);
    free(hstate);
    free(pre);
    return strikes;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * n), *kept = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int m;
    int strikes = strike_off(a, n, kept, &m);
    printf("%d %d\n", strikes, m);
    for (int i = 0; i < m; i++) printf(i ? " %d" : "%d", kept[i]);
    if (m > 0) printf("\n");
    free(a);
    free(kept);
    return 0;
}
