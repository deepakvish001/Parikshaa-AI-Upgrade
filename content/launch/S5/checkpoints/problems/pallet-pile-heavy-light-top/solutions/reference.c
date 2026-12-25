#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A min-heap of keys. A key is weight * 100000 + arrival number; the heavy heap stores its negative. */
static void heap_push(long long* h, int* n, long long key) {
    int i = (*n)++;
    while (i > 0 && h[(i - 1) / 2] > key) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = key;
}

static void heap_pop(long long* h, int* n) {
    long long last = h[--*n];
    int i = 0;
    for (;;) {
        int c = 2 * i + 1;
        if (c >= *n) break;
        if (c + 1 < *n && h[c + 1] < h[c]) c++;
        if (h[c] >= last) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = last;
}

/* ops holds q pairs {type, w}: 0 put w, 1 top, 2 heavy, 3 light. Fill out and return how many reports. */
int pallet_pile(int q, const int* ops, int* out) {
    int* weight = (int*)malloc(q * sizeof(int));
    int* stack = (int*)malloc(q * sizeof(int));
    char* gone = (char*)calloc(q, 1);
    long long* big = (long long*)malloc(q * sizeof(long long));
    long long* small = (long long*)malloc(q * sizeof(long long));
    int count = 0, size = 0, height = 0, bigs = 0, smalls = 0;
    for (int k = 0; k < q; k++) {
        int type = ops[2 * k], w = ops[2 * k + 1];
        if (type == 0) {
            long long key = w * 100000LL + size;
            weight[size] = w;
            stack[height++] = size;
            heap_push(big, &bigs, -key);
            heap_push(small, &smalls, key);
            size++;
            continue;
        }
        while (height > 0 && gone[stack[height - 1]]) height--;
        if (height == 0) {
            out[count++] = -1;
            continue;
        }
        int i;
        if (type == 1) {
            i = stack[--height];
        } else if (type == 2) {
            while (gone[(-big[0]) % 100000]) heap_pop(big, &bigs);
            i = (int)((-big[0]) % 100000);
            heap_pop(big, &bigs);
        } else {
            while (gone[small[0] % 100000]) heap_pop(small, &smalls);
            i = (int)(small[0] % 100000);
            heap_pop(small, &smalls);
        }
        gone[i] = 1;
        out[count++] = weight[i];
    }
    free(weight);
    free(stack);
    free(gone);
    free(big);
    free(small);
    return count;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* ops = (int*)calloc(2 * q, sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int k = 0; k < q; k++) {
        char word[8];
        scanf("%7s", word);
        if (strcmp(word, "put") == 0) scanf("%d", &ops[2 * k + 1]);
        else ops[2 * k] = word[0] == 't' ? 1 : word[0] == 'h' ? 2 : 3;
    }
    int count = pallet_pile(q, ops, out);
    for (int k = 0; k < count; k++) printf("%s%d", k ? " " : "", out[k]);
    printf("\n");
    return 0;
}
