#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void pick(const char* roll, int length, char* out) {
    int size = strlen(roll), drop = size - length, top = 0;
    char stack[1005];
    for (int i = 0; i < size; i++) {
        while (drop > 0 && top > 0 && stack[top - 1] < roll[i]) {
            top--;
            drop--;
        }
        stack[top++] = roll[i];
    }
    memcpy(out, stack, length);
    out[length] = '\0';
}

/* a and b are strings of digits. Write the largest code of k digits into answer. */
void best_code(const char* a, const char* b, int k, char* answer) {
    int n = strlen(a), m = strlen(b);
    int low = k - m > 0 ? k - m : 0;
    int high = k < n ? k : n;
    char x[1005], y[1005], out[1005];
    answer[0] = '\0';
    for (int take = low; take <= high; take++) {
        pick(a, take, x);
        pick(b, k - take, y);
        int i = 0, j = 0;
        for (int at = 0; at < k; at++) {
            if (strcmp(x + i, y + j) > 0) out[at] = x[i++];
            else out[at] = y[j++];
        }
        out[k] = '\0';
        if (strcmp(out, answer) > 0) strcpy(answer, out);
    }
}

int main(void) {
    int k;
    char a[505], b[505], answer[1005];
    if (scanf("%d %504s %504s", &k, a, b) != 3) return 0;
    best_code(a, b, k, answer);
    printf("%s\n", answer);
    return 0;
}
