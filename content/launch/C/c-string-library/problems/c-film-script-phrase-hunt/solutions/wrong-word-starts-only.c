#include <stdio.h>
#include <string.h>

void hunt(const char *script, const char *phrase, int *count, int *first, int *last) {
    *count = *first = *last = 0;
    const char *p = strstr(script, phrase);
    while (p != NULL) {
        int place = (int)(p - script) + 1;
        if (*count == 0) *first = place;
        *last = place;
        (*count)++;
        const char *space = strchr(p, ' ');
        p = space ? strstr(space + 1, phrase) : NULL;
    }
}

static void readLine(char *s, int size) {
    if (!fgets(s, size, stdin)) s[0] = '\0';
    s[strcspn(s, "\r\n")] = '\0';
}

int main(void) {
    char script[1100], phrase[64], number[32];
    int q = 0;
    readLine(script, sizeof script);
    readLine(number, sizeof number);
    sscanf(number, "%d", &q);
    while (q--) {
        int count = 0, first = 0, last = 0;
        readLine(phrase, sizeof phrase);
        hunt(script, phrase, &count, &first, &last);
        printf("%d %d %d\n", count, first, last);
    }
    return 0;
}
