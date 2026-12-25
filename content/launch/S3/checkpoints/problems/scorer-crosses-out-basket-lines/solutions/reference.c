#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[9];
    int points;
} Line;

static int by_name(const void* a, const void* b) {
    return strcmp(((const Line*)a)->name, ((const Line*)b)->name);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    Line* lines = (Line*)malloc(q * sizeof(Line));
    int size = 0;
    for (int i = 0; i < q; i++) {
        char word[8];
        if (scanf("%7s", word) != 1) return 0;
        if (word[0] == 'a') {
            if (scanf("%8s %d", lines[size].name, &lines[size].points) != 2) return 0;
            size++;
        } else if (size > 0) {
            size--;
        }
    }
    qsort(lines, size, sizeof(Line), by_name);
    char best[9] = "none";
    long long most = 0, sum = 0;
    for (int i = 0; i < size; i++) {
        sum += lines[i].points;
        if (i + 1 == size || strcmp(lines[i].name, lines[i + 1].name) != 0) {
            if (sum > most) {
                most = sum;
                strcpy(best, lines[i].name);
            }
            sum = 0;
        }
    }
    printf("%s %lld\n", best, most);
    free(lines);
    return 0;
}
