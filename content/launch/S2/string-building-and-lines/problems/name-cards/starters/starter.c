#include <stdio.h>
#include <string.h>
#include <ctype.h>

/* line is one whole line "first last city" with single spaces, like "aMaN verMA delhi".
   Write "LAST, First (city)" into card: the last name all capitals, the first name with only
   its first letter capital, and the city exactly as typed. Example: "VERMA, Aman (delhi)".
   Tip: sscanf(line, "%63s %63s %63s", first, last, city) splits the line into words. */
void make_card(const char *line, char *card) {
    /* TODO: your code here */
    card[0] = '\0';
}

int main(void) {
    static char line[256], card[256];
    if (!fgets(line, sizeof line, stdin)) return 0;
    int n;
    sscanf(line, "%d", &n);
    for (int k = 0; k < n; k++) {
        if (!fgets(line, sizeof line, stdin)) break;
        line[strcspn(line, "\r\n")] = '\0';
        make_card(line, card);
        printf("%s\n", card);
    }
    return 0;
}
