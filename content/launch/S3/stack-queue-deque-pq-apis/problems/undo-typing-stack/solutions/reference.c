#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no stack type: a char array and a top count do the job. text[0..top-1] is the text,
   so push is text[top++] = c and pop is top--, after checking that top > 0. */
int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char *text = malloc((size_t)q + 1);
    char *out = malloc((size_t)400000 + (size_t)q * 7 + 16);
    size_t len = 0;
    int top = 0;
    char cmd[8], c[4];
    for (int i = 0; i < q; i++) {
        if (scanf("%7s", cmd) != 1) return 0;
        if (strcmp(cmd, "type") == 0) {
            if (scanf("%3s", c) != 1) return 0;
            text[top++] = c[0];
        } else if (strcmp(cmd, "undo") == 0) {
            if (top > 0) top--;
        } else if (top == 0) {
            memcpy(out + len, "EMPTY\n", 6);
            len += 6;
        } else {
            memcpy(out + len, text, (size_t)top);
            len += (size_t)top;
            out[len++] = '\n';
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(text);
    return 0;
}
