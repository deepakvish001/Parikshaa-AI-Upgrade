#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no queue type: an array of names with 2 indexes does the job. Names join at index
   tail and are served from index head, so both are O(1) and nothing is ever shifted. */
int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char (*names)[9] = malloc(sizeof(char[9]) * (size_t)q);
    char *out = malloc((size_t)q * 10 + 16);
    size_t len = 0;
    int head = 0, tail = 0;
    char cmd[8];
    for (int i = 0; i < q; i++) {
        if (scanf("%7s", cmd) != 1) return 0;
        if (strcmp(cmd, "join") == 0) {
            if (scanf("%8s", names[tail]) != 1) return 0;
            tail++;
        } else if (strcmp(cmd, "serve") == 0) {
            if (head == tail) {
                len += sprintf(out + len, "NOBODY\n");
            } else {
                len += sprintf(out + len, "%s\n", names[head]);
                head++;
            }
        } else {
            len += sprintf(out + len, "%d\n", tail - head);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(names);
    return 0;
}
