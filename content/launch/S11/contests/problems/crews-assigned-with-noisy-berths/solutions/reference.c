#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MODV 998244353LL

static long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MODV;
        b = b * b % MODV;
        e >>= 1;
    }
    return r;
}

static void transform(long long* a, int n, int back) {
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) {
            long long s = a[i];
            a[i] = a[j];
            a[j] = s;
        }
    }
    static long long roots[1 << 17];
    for (int len = 2; len <= n; len <<= 1) {
        long long w = power(3, (MODV - 1) / len);
        if (back) w = power(w, MODV - 2);
        roots[0] = 1;
        for (int i = 1; i < len / 2; i++) roots[i] = roots[i - 1] * w % MODV;
        for (int i = 0; i < n; i += len) {
            for (int k = 0; k < len / 2; k++) {
                long long u = a[i + k], v = a[i + k + len / 2] * roots[k] % MODV;
                a[i + k] = (u + v) % MODV;
                a[i + k + len / 2] = (u - v + MODV) % MODV;
            }
        }
    }
    if (back) {
        long long inverse = power(n, MODV - 2);
        for (int i = 0; i < n; i++) a[i] = a[i] * inverse % MODV;
    }
}

typedef struct {
    long long* c;
    int size;
} Poly;

static Poly times(Poly a, Poly b) {
    Poly r;
    r.size = a.size + b.size - 1;
    if (a.size <= 40 || b.size <= 40) {
        r.c = calloc(r.size, sizeof(long long));
        for (int i = 0; i < a.size; i++)
            for (int j = 0; j < b.size; j++) r.c[i + j] = (r.c[i + j] + a.c[i] * b.c[j]) % MODV;
    } else {
        int len = 1;
        while (len < r.size) len <<= 1;
        long long* p = calloc(len, sizeof(long long));
        long long* q = calloc(len, sizeof(long long));
        memcpy(p, a.c, a.size * sizeof(long long));
        memcpy(q, b.c, b.size * sizeof(long long));
        transform(p, len, 0);
        transform(q, len, 0);
        for (int i = 0; i < len; i++) p[i] = p[i] * q[i] % MODV;
        transform(p, len, 1);
        free(q);
        r.c = p;
    }
    free(a.c);
    free(b.c);
    return r;
}

static long long *fact, *inv;

static long long choose(int a, int b) {
    if (b < 0 || b > a) return 0;
    return fact[a] * inv[b] % MODV * inv[a - b] % MODV;
}

static Poly* heap;
static int heap_size;

static void push(Poly p) {
    int i = heap_size++;
    while (i > 0 && heap[(i - 1) / 2].size > p.size) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = p;
}

static Poly pop(void) {
    Poly top = heap[0];
    Poly last = heap[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int child = 2 * i + 1;
        if (child + 1 < heap_size && heap[child + 1].size < heap[child].size) child++;
        if (heap[child].size >= last.size) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = last;
    return top;
}

long long count_plans(int n, int m, const int* x, const int* y, int t) {
    int top = m + 2 * n + 3;
    fact = malloc(top * sizeof(long long));
    inv = malloc(top * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i < top; i++) fact[i] = fact[i - 1] * i % MODV;
    inv[top - 1] = power(fact[top - 1], MODV - 2);
    for (int i = top - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MODV;
    int all = n + m + 1;
    int* head = malloc(all * sizeof(int));
    int* next = malloc((4 * n + 1) * sizeof(int));
    int* to = malloc((4 * n + 1) * sizeof(int));
    int* degree = calloc(all, sizeof(int));
    for (int i = 0; i < all; i++) head[i] = -1;
    int used = 0;
    for (int i = 0; i < n; i++) {
        int count = x[i] == y[i] ? 1 : 2;
        for (int j = 0; j < count; j++) {
            int v = n + (j ? y[i] : x[i]);
            to[used] = v;
            next[used] = head[i];
            head[i] = used++;
            to[used] = i;
            next[used] = head[v];
            head[v] = used++;
            degree[i]++;
            degree[v]++;
        }
    }
    char* seen = calloc(all, 1);
    int* stack = malloc(all * sizeof(int));
    heap = malloc((n + 1) * sizeof(Poly));
    heap_size = 0;
    for (int start = 0; start < n; start++) {
        if (seen[start]) continue;
        seen[start] = 1;
        int size = 0, vertices = 0, ends = 0;
        stack[size++] = start;
        while (size > 0) {
            int v = stack[--size];
            vertices++;
            ends += degree[v];
            for (int e = head[v]; e >= 0; e = next[e]) {
                int u = to[e];
                if (!seen[u]) {
                    seen[u] = 1;
                    stack[size++] = u;
                }
            }
        }
        int edges = ends / 2;
        Poly p;
        if (edges == vertices) {
            p.size = edges / 2 + 1;
            p.c = malloc(p.size * sizeof(long long));
            for (int k = 0; k < p.size; k++) p.c[k] = edges * choose(edges - k, k) % MODV * power(edges - k, MODV - 2) % MODV;
        } else {
            p.size = (edges + 1) / 2 + 1;
            p.c = malloc(p.size * sizeof(long long));
            for (int k = 0; k < p.size; k++) p.c[k] = choose(edges - k + 1, k);
        }
        push(p);
    }
    while (heap_size > 1) {
        Poly a = pop();
        Poly b = pop();
        push(times(a, b));
    }
    Poly ways = heap[0];
    long long total = 0;
    for (int k = t; k < ways.size; k++) {
        long long term = choose(k, t) * ways.c[k] % MODV * fact[m - k] % MODV * inv[m - n] % MODV;
        total = (total + ((k - t) % 2 ? MODV - term : term)) % MODV;
    }
    return total;
}

int main(void) {
    int n, m, t;
    if (scanf("%d %d %d", &n, &m, &t) != 3) return 0;
    int* x = malloc(n * sizeof(int));
    int* y = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%lld\n", count_plans(n, m, x, y, t));
    return 0;
}
