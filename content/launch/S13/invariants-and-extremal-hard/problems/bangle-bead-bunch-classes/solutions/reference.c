#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int r;
    int* colour;
    int* beads;
} Bangle;

typedef struct {
    int n, number;
    long long* ring;
} Name;

/* a run is one number: colour * 2^20 + count */
static void smallest_rotation(const long long* ring, int n, long long* out) {
    int i = 0, j = 1, same = 0;
    while (i < n && j < n && same < n) {
        long long a = ring[(i + same) % n], b = ring[(j + same) % n];
        if (a == b) {
            same++;
            continue;
        }
        if (a > b) i += same + 1;
        else j += same + 1;
        if (i == j) j++;
        same = 0;
    }
    int start = i < j ? i : j;
    for (int x = 0; x < n; x++) out[x] = ring[(start + x) % n];
}

static int compare_rings(const long long* a, const long long* b, int n) {
    for (int i = 0; i < n; i++)
        if (a[i] != b[i]) return a[i] < b[i] ? -1 : 1;
    return 0;
}

static int compare_names(const void* p, const void* q) {
    const Name* a = (const Name*)p;
    const Name* b = (const Name*)q;
    if (a->n != b->n) return a->n < b->n ? -1 : 1;
    int c = compare_rings(a->ring, b->ring, a->n);
    return c ? c : a->number - b->number;
}

/* k[i] is the bunch size of colour i (from 1). Writes the m answers. */
void same_bangle(const int* k, int m, const Bangle* bangles, int* answer) {
    Name* names = (Name*)malloc(m * sizeof(Name));
    for (int t = 0; t < m; t++) {
        int r = bangles[t].r, top = 0;
        int* colours = (int*)malloc(r * sizeof(int));
        int* counts = (int*)malloc(r * sizeof(int));
        for (int q = 0; q < r; q++) {
            int colour = bangles[t].colour[q], beads = bangles[t].beads[q];
            if (top > 0 && colours[top - 1] == colour) beads += counts[--top];
            beads %= k[colour];
            if (beads) {
                colours[top] = colour;
                counts[top++] = beads;
            }
        }
        int lo = 0, hi = top - 1;
        while (lo < hi && colours[lo] == colours[hi]) {
            int beads = (counts[lo] + counts[hi]) % k[colours[lo]];
            hi--;
            if (beads) {
                counts[lo] = beads;
                break;
            }
            lo++;
        }
        int n = hi - lo + 1;
        long long* ring = (long long*)malloc((n + 1) * sizeof(long long));
        long long* one = (long long*)malloc((n + 1) * sizeof(long long));
        long long* two = (long long*)malloc((n + 1) * sizeof(long long));
        for (int i = 0; i < n; i++) ring[i] = ((long long)colours[lo + i] << 20) + counts[lo + i];
        smallest_rotation(ring, n, one);
        for (int i = 0; i < n / 2; i++) {
            long long x = ring[i];
            ring[i] = ring[n - 1 - i];
            ring[n - 1 - i] = x;
        }
        smallest_rotation(ring, n, two);
        int first = compare_rings(one, two, n) <= 0;
        names[t].n = n;
        names[t].number = t;
        names[t].ring = first ? one : two;
        free(first ? two : one);
        free(ring);
        free(colours);
        free(counts);
    }
    qsort(names, m, sizeof(Name), compare_names);
    int head = 0;
    for (int t = 0; t < m; t++) {
        if (names[t].n != names[head].n || compare_rings(names[t].ring, names[head].ring, names[t].n) != 0) head = t;
        answer[names[t].number] = names[head].number + 1;
    }
    for (int t = 0; t < m; t++) free(names[t].ring);
    free(names);
}

int main(void) {
    int m, c;
    if (scanf("%d %d", &m, &c) != 2) return 0;
    int* k = (int*)calloc(c + 1, sizeof(int));
    for (int i = 1; i <= c; i++) scanf("%d", &k[i]);
    Bangle* bangles = (Bangle*)malloc(m * sizeof(Bangle));
    for (int t = 0; t < m; t++) {
        int r;
        scanf("%d", &r);
        bangles[t].r = r;
        bangles[t].colour = (int*)malloc(r * sizeof(int));
        bangles[t].beads = (int*)malloc(r * sizeof(int));
        for (int q = 0; q < r; q++) scanf("%d %d", &bangles[t].colour[q], &bangles[t].beads[q]);
    }
    int* answer = (int*)calloc(m, sizeof(int));
    same_bangle(k, m, bangles, answer);
    for (int t = 0; t < m; t++) printf("%d ", answer[t]);
    printf("\n");
    return 0;
}
