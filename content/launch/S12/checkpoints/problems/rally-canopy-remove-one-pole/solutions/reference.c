#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long X[50005], H[50005];
static int hull[50005], part[50005];

static int add(int* st, int size, int i) {
    while (size > 1) {
        int p = st[size - 2], q = st[size - 1];
        if ((X[q] - X[p]) * (H[i] - H[p]) - (H[q] - H[p]) * (X[i] - X[p]) < 0) break;
        size--;
    }
    st[size] = i;
    return size + 1;
}

static long long edge(int p, int q) {
    return (X[q] - X[p]) * (H[p] + H[q]);
}

static long long wall(const int* st, int size) {
    long long s = 0;
    for (int i = 1; i < size; i++) s += edge(st[i - 1], st[i]);
    return s;
}

/* X[i], H[i] describe pole i+1. Returns the pole and writes twice the area. */
int remove_pole(int n, long long* twice) {
    static char corner[50005];
    int size = 0;
    for (int i = 0; i < n; i++) size = add(hull, size, i);
    long long total = wall(hull, size), best = -1;
    int pole = 0;
    for (int i = 0; i < size; i++) corner[hull[i]] = 1;
    for (int i = 1; i < n - 1; i++)
        if (!corner[i]) {
            best = total;
            pole = i + 1;
            break;
        }
    for (int c = 1; c + 1 < size; c++) {
        int left = hull[c - 1], gone = hull[c], right = hull[c + 1];
        part[0] = left;
        int m = 1;
        for (int i = left + 1; i <= right; i++)
            if (i != gone) m = add(part, m, i);
        long long value = total - edge(left, gone) - edge(gone, right) + wall(part, m);
        if (best < 0 || value < best || (value == best && gone + 1 < pole)) {
            best = value;
            pole = gone + 1;
        }
    }
    *twice = best;
    return pole;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %lld", &X[i], &H[i]);
    long long twice;
    int pole = remove_pole(n, &twice);
    printf("%d %lld\n", pole, twice);
    return 0;
}
