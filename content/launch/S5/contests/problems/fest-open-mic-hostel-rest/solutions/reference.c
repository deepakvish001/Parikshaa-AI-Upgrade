#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* hostels;
static int by_hostel(const void* x, const void* y) {
    int i = *(const int*)x, j = *(const int*)y;
    if (hostels[i] != hostels[j]) return hostels[i] < hostels[j] ? -1 : 1;
    return i - j;
}
static void push(int* heap, int* size, int value) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2] > value) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = value;
}
static int pop(int* heap, int* size) {
    int top = heap[0], last = heap[--(*size)], i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && heap[c + 1] < heap[c]) c++;
        if (heap[c] >= last) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}

/* t and h have n entries, in sheet order. Fill start[0..n-1] with the starting minutes. */
void stage_times(int n, int k, const int* t, const int* h, long long* start) {
    int* order = (int*)malloc(n * sizeof(int));
    int* group = (int*)malloc(n * sizeof(int));
    int* next = (int*)malloc(n * sizeof(int));
    int* head = (int*)malloc(n * sizeof(int));
    int* tail = (int*)malloc(n * sizeof(int));
    char* resting = (char*)calloc(n, 1);
    long long* free_at = (long long*)malloc(n * sizeof(long long));
    int* freed = (int*)malloc(n * sizeof(int));
    int* heap = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) order[i] = i;
    hostels = h;
    qsort(order, n, sizeof(int), by_hostel);
    int groups = 0;
    for (int i = 0; i < n; i++) {
        if (i == 0 || h[order[i]] != h[order[i - 1]]) {
            head[groups] = -1;
            groups++;
        }
        group[order[i]] = groups - 1;
    }
    long long minute = 0;
    int signed_up = 0, done = 0, front = 0, back = 0, size = 0;
    while (done < n) {
        while (signed_up < n && t[signed_up] <= minute) {
            int g = group[signed_up];
            next[signed_up] = -1;
            if (head[g] < 0) {
                head[g] = signed_up;
                if (!resting[g]) push(heap, &size, signed_up);
            } else {
                next[tail[g]] = signed_up;
            }
            tail[g] = signed_up;
            signed_up++;
        }
        while (front < back && free_at[front] <= minute) {
            int g = freed[front++];
            resting[g] = 0;
            if (head[g] >= 0) push(heap, &size, head[g]);
        }
        if (size == 0) {
            long long jump = signed_up < n ? t[signed_up] : -1;
            if (front < back && (jump < 0 || free_at[front] < jump)) jump = free_at[front];
            minute = jump;
            continue;
        }
        int act = pop(heap, &size);
        int g = group[act];
        head[g] = next[act];
        start[act] = minute;
        resting[g] = 1;
        free_at[back] = minute + k + 1;
        freed[back++] = g;
        minute++;
        done++;
    }
    free(order);
    free(group);
    free(next);
    free(head);
    free(tail);
    free(resting);
    free(free_at);
    free(freed);
    free(heap);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* h = (int*)malloc(n * sizeof(int));
    long long* start = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %d", &t[i], &h[i]);
    stage_times(n, k, t, h, start);
    for (int i = 0; i < n; i++) printf("%lld%c", start[i], i + 1 < n ? ' ' : '\n');
    free(t);
    free(h);
    free(start);
    return 0;
}
