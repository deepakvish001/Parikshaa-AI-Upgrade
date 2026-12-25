#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int value;
    int day;
} Reading;

static int by_value(const void* x, const void* y) {
    const Reading* a = x;
    const Reading* b = y;
    if (a->value != b->value) return a->value < b->value ? -1 : 1;
    return a->day - b->day;
}

void days_since(int n, const int* temp, int* answer) {
    Reading* r = malloc(n * sizeof(Reading));
    for (int i = 0; i < n; i++) {
        r[i].value = temp[i];
        r[i].day = i;
    }
    qsort(r, n, sizeof(Reading), by_value);
    for (int i = 0; i < n; i++) {
        answer[r[i].day] = i > 0 && r[i - 1].value == r[i].value ? r[i].day - r[i - 1].day : -1;
    }
    free(r);
}

int main(void) {
    static int temp[100000], answer[100000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &temp[i]);
    days_since(n, temp, answer);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", answer[i]);
    printf("\n");
    return 0;
}
