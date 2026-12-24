#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void heapPush(int* heap, int* size, int value) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2] > value) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = value;
}

static int heapPop(int* heap, int* size) {
    int top = heap[0], last = heap[--(*size)], i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && heap[c + 1] < heap[c]) c++;
        if (heap[c] >= last) break;
        heap[i] = heap[c];
        i = c;
    }
    if (*size > 0) heap[i] = last;
    return top;
}

/* Writes the bed of every arrival into result and returns how many there are. */
int assign_beds(int k, int q, const char* kinds, const int* ids, int* result) {
    static int bed[100001], freed[100001], line[100001], order[100001];
    static char gone[100001];
    int size = 0, unused = 1, head = 0, tail = 0, count = 0;
    for (int i = 0; i < q; i++) {
        int p = ids[i];
        if (kinds[i] == 'A') {
            order[count++] = p;
            if (size > 0)
                bed[p] = heapPop(freed, &size);
            else if (unused <= k)
                bed[p] = unused++;
            else
                line[tail++] = p;
            continue;
        }
        if (bed[p] == 0) {
            gone[p] = 1;
            continue;
        }
        while (head < tail && gone[line[head]]) head++;
        if (head < tail)
            bed[line[head++]] = bed[p];
        else
            heapPush(freed, &size, bed[p]);
    }
    for (int i = 0; i < count; i++) result[i] = bed[order[i]];
    return count;
}

int main(void) {
    int k, q;
    if (scanf("%d %d", &k, &q) != 2) return 0;
    char* kinds = malloc(q);
    int* ids = malloc(q * sizeof(int));
    int* result = malloc(q * sizeof(int));
    for (int i = 0; i < q; i++)
        if (scanf(" %c %d", &kinds[i], &ids[i]) != 2) return 0;
    int count = assign_beds(k, q, kinds, ids, result);
    for (int i = 0; i < count; i++) printf("%s%d", i ? " " : "", result[i]);
    printf("\n");
    free(kinds);
    free(ids);
    free(result);
    return 0;
}
