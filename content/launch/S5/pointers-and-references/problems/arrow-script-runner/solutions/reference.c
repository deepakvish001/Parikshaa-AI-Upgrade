#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Array pool: box i has val[i] and nxt[i]. Box 0 is never used, so 0 plays the role of null. */
static int *val, *nxt;
static int boxes = 0;

/* A small hash table: variable name (1 to 6 letters) -> the box it points to (0 = null). */
#define HSIZE 131072
static char keys[HSIZE][8];
static int used[HSIZE], boxOf[HSIZE];

static int slot(const char *name) {
    unsigned h = 0;
    for (const char *c = name; *c; c++) h = h * 131 + (unsigned char)*c;
    int i = h & (HSIZE - 1);
    while (used[i] && strcmp(keys[i], name) != 0) i = (i + 1) & (HSIZE - 1);
    if (!used[i]) {
        used[i] = 1;
        strcpy(keys[i], name);
        boxOf[i] = 0;
    }
    return i;
}

static int ends_with(const char *s, const char *t) {
    size_t a = strlen(s), b = strlen(t);
    return a >= b && strcmp(s + a - b, t) == 0;
}

/* The box a word names: "null" is 0, otherwise the variable's box. */
static int box_of(const char *w) {
    if (strcmp(w, "null") == 0) return 0;
    return boxOf[slot(w)];
}

void run_script(int m) {
    char w0[32], eq[8], w2[32], w3[32];
    for (int i = 0; i < m; i++) {
        scanf("%31s", w0);
        if (strcmp(w0, "print") == 0) {
            scanf("%31s", w2);
            int box = box_of(w2);
            if (box == 0) {
                printf("null\n");
                continue;
            }
            printf("%d", val[box]);
            for (box = nxt[box]; box != 0; box = nxt[box]) printf(" %d", val[box]);
            printf("\n");
            continue;
        }
        scanf("%7s %31s", eq, w2);
        if (ends_with(w0, ".next")) {
            w0[strlen(w0) - 5] = 0;
            nxt[box_of(w0)] = box_of(w2);
        } else if (ends_with(w0, ".val")) {
            w0[strlen(w0) - 4] = 0;
            val[box_of(w0)] = atoi(w2);
        } else if (strcmp(w2, "new") == 0) {
            scanf("%31s", w3);
            boxes++;
            val[boxes] = atoi(w3);
            nxt[boxes] = 0;
            boxOf[slot(w0)] = boxes;
        } else if (ends_with(w2, ".next")) {
            w2[strlen(w2) - 5] = 0;
            int b = nxt[box_of(w2)];
            boxOf[slot(w0)] = b;
        } else {
            int b = box_of(w2);
            boxOf[slot(w0)] = b;
        }
    }
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    val = calloc(m + 1, sizeof(int));
    nxt = calloc(m + 1, sizeof(int));
    run_script(m);
    free(val);
    free(nxt);
    return 0;
}
