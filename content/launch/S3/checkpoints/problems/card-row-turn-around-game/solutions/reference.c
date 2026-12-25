#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the numbers said into said and returns how many there are. */
int play_row(int q, const char* kind, const int* value, int* said) {
    int* row = malloc((2 * q + 1) * sizeof(int));
    int head = q, tail = q, turned = 0, count = 0;
    for (int i = 0; i < q; i++) {
        if (kind[i] == 'A') {
            if (turned) row[--head] = value[i];
            else row[tail++] = value[i];
        } else if (kind[i] == 'F') {
            turned = !turned;
        } else if (head == tail) {
            said[count++] = -1;
        } else {
            said[count++] = turned ? row[--tail] : row[head++];
        }
    }
    free(row);
    return count;
}

int main(void) {
    static char kind[100000];
    static int value[100000], said[100000];
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        if (scanf(" %c", &kind[i]) != 1) return 0;
        if (kind[i] == 'A' && scanf("%d", &value[i]) != 1) return 0;
    }
    int count = play_row(q, kind, value, said);
    for (int i = 0; i < count; i++) printf("%d\n", said[i]);
    return 0;
}
