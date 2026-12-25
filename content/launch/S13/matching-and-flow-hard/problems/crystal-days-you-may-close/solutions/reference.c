#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long* heap;
static int heap_size = 0;

static void heap_push(long long x) {
    int v = ++heap_size;
    while (v > 1 && heap[v / 2] > x) {
        heap[v] = heap[v / 2];
        v /= 2;
    }
    heap[v] = x;
}

static long long heap_pop(void) {
    long long top = heap[1], x = heap[heap_size--];
    int v = 1;
    while (2 * v <= heap_size) {
        int c = 2 * v;
        if (c < heap_size && heap[c + 1] < heap[c]) c++;
        if (heap[c] >= x) break;
        heap[v] = heap[c];
        v = c;
    }
    heap[v] = x;
    return top;
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int larger(int a, int b) { return a > b ? a : b; }

/* Crystal i may grow on the days l[i]..r[i]. Returns M and fills days[0..n-1] with '0' and '1'. */
int closable_days(int n, int m, const int* l, const int* r, char* days) {
    const long long MASK = (1 << 20) - 1;
    long long* by_start = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) by_start[i] = ((long long)l[i] << 20) | i;
    qsort(by_start, m, sizeof(long long), by_value);
    heap = (long long*)malloc((m + 2) * sizeof(long long));
    int* grows = (int*)malloc((n + 1) * sizeof(int));
    int at = 0, most = 0;
    for (int day = 1; day <= n; day++) {
        grows[day] = -1;
        while (at < m && (by_start[at] >> 20) == day) {
            int i = (int)(by_start[at++] & MASK);
            heap_push(((long long)r[i] << 20) | i);
        }
        while (heap_size && (heap[1] >> 20) < day) heap_pop();
        if (heap_size) {
            grows[day] = (int)(heap_pop() & MASK);
            most++;
        }
    }
    long long* busy = (long long*)malloc((most + 1) * sizeof(long long));
    int k = 0;
    for (int d = 1; d <= n; d++)
        if (grows[d] >= 0) busy[k++] = ((long long)l[grows[d]] << 20) | d;
    qsort(busy, most, sizeof(long long), by_value);
    int size = 1;
    while (size < most) size *= 2;
    int* last = (int*)calloc(2 * size, sizeof(int));
    for (int j = 0; j < most; j++) last[size + j] = r[grows[busy[j] & MASK]];
    for (int v = size - 1; v; v--) last[v] = larger(last[2 * v], last[2 * v + 1]);
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    int top = 0;
    for (int d = 1; d <= n; d++) {
        days[d - 1] = '0';
        if (grows[d] < 0) {
            days[d - 1] = '1';
            stack[top++] = d;
        }
    }
    while (top) {
        int f = stack[--top];
        while (last[1] >= f) {
            int v = 1;
            while (v < size) {
                v *= 2;
                if (last[v] < f) v++;
            }
            long long b = busy[v - size];
            if ((b >> 20) > f) break;
            int d = (int)(b & MASK);
            days[d - 1] = '1';
            stack[top++] = d;
            last[v] = 0;
            for (v >>= 1; v; v >>= 1) last[v] = larger(last[2 * v], last[2 * v + 1]);
        }
    }
    free(by_start);
    free(heap);
    free(grows);
    free(busy);
    free(last);
    free(stack);
    return most;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* l = (int*)malloc(m * sizeof(int));
    int* r = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &l[i], &r[i]);
    char* days = (char*)calloc(n + 1, 1);
    int most = closable_days(n, m, l, r, days);
    printf("%d\n%s\n", most, days);
    free(l);
    free(r);
    free(days);
    return 0;
}
