#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void go(const char* word, int n, int i, char* form, int length, int run, char (*forms)[20], int* count) {
    if (run && i == n) length += sprintf(form + length, "%d", run);
    if (i == n) {
        form[length] = '\0';
        strcpy(forms[(*count)++], form);
        return;
    }
    int at = length;
    if (run) at += sprintf(form + at, "%d", run);
    form[at] = word[i];
    go(word, n, i + 1, form, at + 1, 0, forms, count);
    go(word, n, i + 1, form, length, run + 1, forms, count);
}

/* Write every short form into forms, keeping a letter before hiding it. Return how many. */
int short_forms(const char* word, char (*forms)[20]) {
    char form[48];
    int count = 0;
    go(word, (int)strlen(word), 0, form, 0, 0, forms, &count);
    return count;
}

int main(void) {
    char word[20];
    if (scanf("%19s", word) != 1) return 0;
    char (*forms)[20] = malloc(sizeof(*forms) * (1 << 15));
    int count = short_forms(word, forms);
    for (int i = 0; i < count; i++) puts(forms[i]);
    free(forms);
    return 0;
}
