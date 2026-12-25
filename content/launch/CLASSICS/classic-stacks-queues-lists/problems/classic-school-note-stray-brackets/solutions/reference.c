#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the text that is left into out (ended by 0) and returns the number of removed brackets. */
int clean_note(const char* s, char* out) {
    int n = (int)strlen(s);
    char* drop = (char*)calloc(n + 1, 1);
    int* waiting = (int*)malloc(sizeof(int) * (n + 1));
    int top = 0, len = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == '(') waiting[top++] = i;
        else if (s[i] == ')') {
            if (top > 0) top--;
            else drop[i] = 1;
        }
    }
    for (int k = 0; k < top; k++) drop[waiting[k]] = 1;
    for (int i = 0; i < n; i++)
        if (!drop[i]) out[len++] = s[i];
    out[len] = 0;
    free(drop);
    free(waiting);
    return n - len;
}

static char note[100005], rest[100005];

int main(void) {
    if (scanf("%100000s", note) != 1) return 0;
    int removed = clean_note(note, rest);
    printf("%d\n%s\n", removed, rest[0] ? rest : "-");
    return 0;
}
