#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define WALL 1000000000000LL
#define ROOM 30005

typedef struct {
    long long size;
    int id;
} Item;

typedef struct {
    Item a[2 * ROOM];
    int n;
} Heap;

static Heap heaps[2];
static long long size_of[ROOM], start_of[ROOM];
static int before[ROOM], after[ROOM];
static char gone[ROOM];

static void push(Heap* h, long long size, int id) {
    int i = ++h->n;
    while (i > 1 && h->a[i / 2].size > size) {
        h->a[i] = h->a[i / 2];
        i /= 2;
    }
    h->a[i].size = size;
    h->a[i].id = id;
}

static Item pop(Heap* h) {
    Item top = h->a[1], last = h->a[h->n--];
    int i = 1;
    while (2 * i <= h->n) {
        int c = 2 * i;
        if (c < h->n && h->a[c + 1].size < h->a[c].size) c++;
        if (h->a[c].size >= last.size) break;
        h->a[i] = h->a[c];
        i = c;
    }
    h->a[i] = last;
    return top;
}

static int by_value(const void* x, const void* y) { return *(const int*)x - *(const int*)y; }

static int enough(int need, int m, const int* sacks, const int* amount, int k, const char* letter, const int* turns) {
    /* even groups are zeros, odd groups are ones; walls of zeros stand at both ends */
    int g = 1;
    long long at = 1, won = 0, lost = 0;
    size_of[0] = WALL;
    start_of[0] = 1 - WALL;
    for (int i = 0; i < m; i++) {
        if ((sacks[i] >= need) == (g % 2 == 1)) {
            size_of[g] = amount[i];
            start_of[g++] = at;
        } else {
            size_of[g - 1] += amount[i];
        }
        at += amount[i];
    }
    if (g % 2 == 1) {
        size_of[g - 1] += WALL;
    } else {
        size_of[g] = WALL;
        start_of[g++] = at;
    }
    heaps[0].n = heaps[1].n = 0;
    for (int i = 0; i < g; i++) {
        before[i] = i - 1;
        after[i] = i + 1;
        gone[i] = 0;
        if (i > 0 && i < g - 1) push(&heaps[i % 2], size_of[i], i);
    }
    for (int j = k - 1; j >= 0; j--) {
        int kind = letter[j] == 'A' ? 0 : 1;
        if (kind == 0) won += turns[j];
        else lost += turns[j];
        long long shift = kind == 0 ? won - lost : lost - won;
        Heap* heap = &heaps[kind];
        while (heap->n > 0 && heap->a[1].size <= shift) {
            Item item = pop(heap);
            int i = item.id;
            if (gone[i] || size_of[i] != item.size) continue;
            int left = before[i], right = after[i];
            gone[i] = gone[right] = 1;
            size_of[left] += size_of[i] + size_of[right];
            after[left] = after[right];
            if (after[left] < g) before[after[left]] = left;
            if (size_of[left] < WALL / 2) push(&heaps[1 - kind], size_of[left], left);
        }
    }
    int i = 0;
    while (after[i] < g && start_of[after[i]] - (after[i] % 2 ? won : lost) <= 1) i = after[i];
    return i % 2;
}

/* block i: amount[i] forts with sacks[i] each; order j: letter[j] has turns[j] turns. Returns the last store. */
int last_store(int m, const int* sacks, const int* amount, int k, const char* letter, const int* turns) {
    int* values = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) values[i] = sacks[i];
    qsort(values, m, sizeof(int), by_value);
    int lo = 0, hi = m - 1;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (enough(values[mid], m, sacks, amount, k, letter, turns)) lo = mid;
        else hi = mid - 1;
    }
    int answer = values[lo];
    free(values);
    return answer;
}

int main(void) {
    int m, k;
    if (scanf("%d %d", &m, &k) != 2) return 0;
    static int sacks[30001], amount[30001], turns[30001];
    static char letter[30001];
    for (int i = 0; i < m; i++) scanf("%d %d", &sacks[i], &amount[i]);
    for (int j = 0; j < k; j++) scanf(" %c %d", &letter[j], &turns[j]);
    printf("%d\n", last_store(m, sacks, amount, k, letter, turns));
    return 0;
}
