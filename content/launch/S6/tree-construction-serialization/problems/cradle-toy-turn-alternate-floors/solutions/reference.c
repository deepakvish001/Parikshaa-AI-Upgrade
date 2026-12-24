#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the record of the turned toy into out[0..m-1]. */
void turned_record(int m, const int* record, int* out) {
    int* left = (int*)calloc(m, sizeof(int));
    int* right = (int*)calloc(m, sizeof(int));
    int* stack = (int*)malloc((m + 2) * sizeof(int));
    int* floors = (int*)malloc((m + 2) * sizeof(int));
    int top = 0, count = 0;
    for (int i = 0; i < m; i++) {
        if (top > 0) {
            int place = stack[--top];
            if (place % 2 == 0) left[place / 2] = i;
            else right[place / 2] = i;
        }
        if (record[i]) {
            stack[top++] = 2 * i + 1;
            stack[top++] = 2 * i;
        }
    }
    stack[0] = 0;
    floors[0] = 1;
    top = 1;
    while (top > 0) {
        int at = stack[--top];
        int floor = floors[top];
        out[count++] = record[at];
        if (record[at]) {
            int a = floor % 2 ? right[at] : left[at];
            int b = floor % 2 ? left[at] : right[at];
            stack[top] = b;
            floors[top++] = floor + 1;
            stack[top] = a;
            floors[top++] = floor + 1;
        }
    }
    free(left);
    free(right);
    free(stack);
    free(floors);
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* record = (int*)malloc(m * sizeof(int));
    int* out = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &record[i]);
    turned_record(m, record, out);
    for (int i = 0; i < m; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    free(record);
    free(out);
    return 0;
}
