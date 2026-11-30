#include <stdio.h>
#include <string.h>
#include <ctype.h>

/* "first last city" becomes "LAST, First (city)". */
void make_card(const char *line, char *card) {
    char first[64], last[64], city[64];
    sscanf(line, "%63s %63s %63s", first, last, city);
    int len = 0;
    for (int i = 0; last[i]; i++) card[len++] = (char)toupper((unsigned char)last[i]);
    card[len++] = ',';
    card[len++] = ' ';
    for (int i = 0; first[i]; i++) {
        if (i == 0) card[len++] = (char)toupper((unsigned char)first[i]);
        else card[len++] = (char)tolower((unsigned char)first[i]);
    }
    card[len++] = ' ';
    card[len++] = '(';
    for (int i = 0; city[i]; i++) card[len++] = city[i];
    card[len++] = ')';
    card[len] = '\0';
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
