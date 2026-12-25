#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int *books; int len; int cap; } Shelf;
typedef struct { Shelf *shelves; int n; int cap; } Rack;

// TODO: write the six functions
void newShelf(Rack *r) {}
void putBook(Rack *r, int i, int book) {}
int takeBook(Rack *r, int i) { return -1; }
void removeShelf(Rack *r, int i) {}
void swapShelves(Rack *r, int i, int k) {}
void freeRack(Rack *r) {}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    Rack r = {NULL, 0, 0};
    while (q--) {
        char cmd[16];
        int i, x = 0;
        if (scanf("%15s", cmd) != 1) break;
        if (strcmp(cmd, "new") == 0) {
            newShelf(&r);
            continue;
        }
        if (scanf("%d", &i) != 1) break;
        int two = strcmp(cmd, "put") == 0 || strcmp(cmd, "swap") == 0;
        if (two && scanf("%d", &x) != 1) break;
        if (i > r.n || (strcmp(cmd, "swap") == 0 && x > r.n)) {
            printf("no shelf\n");
            continue;
        }
        i--;
        if (strcmp(cmd, "put") == 0) putBook(&r, i, x);
        else if (strcmp(cmd, "take") == 0) printf("%d\n", takeBook(&r, i));
        else if (strcmp(cmd, "remove") == 0) removeShelf(&r, i);
        else if (strcmp(cmd, "swap") == 0) swapShelves(&r, i, x - 1);
        else {
            long long sum = 0;
            for (int j = 0; j < r.shelves[i].len; j++) sum += r.shelves[i].books[j];
            printf("%d %lld\n", r.shelves[i].len, sum);
        }
    }
    printf("rack %d\n", r.n);
    for (int i = 0; i < r.n; i++) {
        printf("%d", r.shelves[i].len);
        for (int j = 0; j < r.shelves[i].len; j++) printf(" %d", r.shelves[i].books[j]);
        printf("\n");
    }
    freeRack(&r);
    return 0;
}
