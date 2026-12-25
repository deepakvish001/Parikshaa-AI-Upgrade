#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the badge numbers in roll call order into order and returns how many. */
int note_order(const char* note, int* order) {
    int size = strlen(note), top = 0, i = 0, count = 0;
    int* value = (int*)malloc((size + 1) * sizeof(int));
    int* groups = (int*)malloc((size + 1) * sizeof(int));
    while (i < size) {
        char c = note[i];
        if (c >= '0' && c <= '9') {
            int v = 0;
            while (i < size && note[i] >= '0' && note[i] <= '9') v = v * 10 + (note[i++] - '0');
            value[top] = v;
            groups[top++] = 0;
            continue;
        }
        if (c == '(' && note[i + 1] == ')') {
            order[count++] = value[top - 1];
            groups[top - 1] = 1;
            i += 2;
            continue;
        }
        if (c == ')') {
            top--;
            if (groups[top] == 0) order[count++] = value[top];
            if (++groups[top - 1] == 1) order[count++] = value[top - 1];
        }
        i++;
    }
    if (groups[0] == 0) order[count++] = value[0];
    free(value);
    free(groups);
    return count;
}

int main(void) {
    char* note = (char*)malloc(400005);
    int* order = (int*)malloc(200005 * sizeof(int));
    if (scanf("%400001s", note) != 1) return 0;
    int count = note_order(note, order);
    for (int i = 0; i < count; i++) printf("%s%d", i ? " " : "", order[i]);
    printf("\n");
    free(note);
    free(order);
    return 0;
}
