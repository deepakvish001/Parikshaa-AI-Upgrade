#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long w, c; } Kit;
typedef struct { Kit s, t; } Segment;

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

static Kit lowest(int n, int k, long long P, long long Q, const int* a, const int* b, long long x, long long y) {
    static long long keys[1000];
    for (int i = 0; i < n; i++) keys[i] = (x * a[i] + y * b[i]) * n + i;
    qsort(keys, n, sizeof(long long), by_value);
    Kit kit = {P, Q};
    for (int j = 0; j < k; j++) {
        kit.w += a[keys[j] % n];
        kit.c += b[keys[j] % n];
    }
    return kit;
}

/* Returns the smallest (P + sum of a) * (Q + sum of b) over k chosen puzzles. */
long long smallest_product(int n, int k, long long P, long long Q, const int* a, const int* b) {
    const long long big = 30000000;
    Kit light = lowest(n, k, P, Q, a, b, big, 1), cheap = lowest(n, k, P, Q, a, b, 1, big);
    long long best = light.w * light.c;
    if (cheap.w * cheap.c < best) best = cheap.w * cheap.c;
    int room = 1024, top = 0;
    Segment* todo = (Segment*)malloc(room * sizeof(Segment));
    todo[top++] = (Segment){light, cheap};
    while (top > 0) {
        Segment now = todo[--top];
        long long x = now.s.c - now.t.c, y = now.t.w - now.s.w;
        Kit c = lowest(n, k, P, Q, a, b, x, y);
        if (c.w * c.c < best) best = c.w * c.c;
        if (x * c.w + y * c.c < x * now.s.w + y * now.s.c) {
            if (top + 2 > room) {
                room *= 2;
                todo = (Segment*)realloc(todo, room * sizeof(Segment));
            }
            todo[top++] = (Segment){c, now.t};
            todo[top++] = (Segment){now.s, c};
        }
    }
    free(todo);
    return best;
}

int main(void) {
    int n, k;
    long long P, Q;
    static int a[1000], b[1000];
    if (scanf("%d %d %lld %lld", &n, &k, &P, &Q) != 4) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    printf("%lld\n", smallest_product(n, k, P, Q, a, b));
    return 0;
}
