#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the letters of the decoded note into out, ending it with '\0'. */
void read_note(const char* s, char* out) {
    int n = (int)strlen(s);
    int* partner = (int*)malloc((n + 1) * sizeof(int));
    int* open = (int*)malloc((n + 1) * sizeof(int));
    int top = 0, length = 0;
    for (int j = 0; j < n; j++) {
        partner[j] = -1;
        if (s[j] == '(') {
            open[top++] = j;
        } else if (s[j] == ')') {
            int i = open[--top];
            partner[i] = j;
            partner[j] = i;
        }
    }
    for (int i = 0, step = 1; i < n; i += step) {
        if (partner[i] >= 0) {
            i = partner[i];
            step = -step;
        } else {
            out[length++] = s[i];
        }
    }
    out[length] = '\0';
    free(partner);
    free(open);
}

int main(void) {
    static char s[100005], out[100005];
    if (scanf("%100000s", s) != 1) return 0;
    read_note(s, out);
    printf("%s\n", out);
    return 0;
}
