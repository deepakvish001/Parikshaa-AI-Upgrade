#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    double value;
    int room, rooms;
} Group;

static Group* heap;
static int heap_size = 0;

static void heap_push(double value, int room, int rooms) {
    int v = ++heap_size;
    while (v > 1 && heap[v / 2].value < value) {
        heap[v] = heap[v / 2];
        v /= 2;
    }
    heap[v].value = value;
    heap[v].room = room;
    heap[v].rooms = rooms;
}

static Group heap_pop(void) {
    Group first = heap[1], x = heap[heap_size--];
    int v = 1;
    while (2 * v <= heap_size) {
        int c = 2 * v;
        if (c < heap_size && heap[c + 1].value > heap[c].value) c++;
        if (heap[c].value <= x.value) break;
        heap[v] = heap[c];
        v = c;
    }
    heap[v] = x;
    return first;
}

static int top(int* boss, int v) {
    while (boss[v] != v) {
        boss[v] = boss[boss[v]];
        v = boss[v];
    }
    return v;
}

/* Rooms are 1..n and index 0 of parent, jars and chemists is not used. Writes one answer for each plan. */
void without_jar(int n, const int* parent, const int* jars, const int* chemists, int q, const int* plans,
                 long long* answer) {
    long long* short_by = (long long*)calloc(n + 1, sizeof(long long));
    int* rooms = (int*)calloc(n + 1, sizeof(int));
    int* boss = (int*)calloc(n + 1, sizeof(int));
    char* done = (char*)calloc(n + 1, 1);
    long long* lack = (long long*)calloc(n + 1, sizeof(long long));
    long long* size = (long long*)calloc(n + 1, sizeof(long long));
    double* average = (double*)calloc(n + 1, sizeof(double));
    heap = (Group*)malloc((2 * n + 2) * sizeof(Group));
    done[0] = 1;
    for (int v = 1; v <= n; v++) {
        boss[v] = v;
        rooms[v] = 1;
        short_by[v] = chemists[v] - jars[v];
        heap_push((double)short_by[v], v, 1);
    }
    int groups = 0;
    while (heap_size) {
        Group g = heap_pop();
        int v = g.room, k = g.rooms;
        if (boss[v] != v || done[v] || rooms[v] != k) continue;
        int up = top(boss, parent[v]);
        if (done[up]) {
            done[v] = 1;
            average[groups] = g.value;
            lack[groups + 1] = lack[groups] + short_by[v];
            size[groups + 1] = size[groups] + k;
            groups++;
        } else {
            boss[v] = up;
            rooms[up] += k;
            short_by[up] += short_by[v];
            heap_push((double)short_by[up] / rooms[up], up, rooms[up]);
        }
    }
    for (int i = 0; i < q; i++) {
        int low = 0, high = groups; /* how many groups have an average above t */
        while (low < high) {
            int mid = (low + high) / 2;
            if (average[mid] > plans[i]) low = mid + 1;
            else high = mid;
        }
        answer[i] = lack[low] - plans[i] * size[low];
    }
    free(short_by);
    free(rooms);
    free(boss);
    free(done);
    free(lack);
    free(size);
    free(average);
    free(heap);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* jars = (int*)calloc(n + 1, sizeof(int));
    int* chemists = (int*)calloc(n + 1, sizeof(int));
    int* plans = (int*)calloc(q, sizeof(int));
    long long* answer = (long long*)calloc(q, sizeof(long long));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &jars[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &chemists[i]);
    for (int i = 0; i < q; i++) scanf("%d", &plans[i]);
    without_jar(n, parent, jars, chemists, q, plans, answer);
    for (int i = 0; i < q; i++) printf("%lld\n", answer[i]);
    free(parent);
    free(jars);
    free(chemists);
    free(plans);
    free(answer);
    return 0;
}
