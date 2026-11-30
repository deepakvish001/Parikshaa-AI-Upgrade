#include <stdio.h>
#include <string.h>

int main(void) {
    char tok[8];
    long long runs = 0;
    int wickets = 0, legal = 0;
    /* The input is one line of tokens, so reading tokens until the end reads exactly that line. */
    while (wickets < 10 && scanf("%7s", tok) == 1) {
        if (strcmp(tok, "W") == 0) {
            wickets++;
            legal++;
        } else if (strcmp(tok, "wd") == 0) {
            runs += 1;
        } else if (tok[0] == 'n') {
            runs += 1;
            if (strlen(tok) == 3) runs += tok[2] - '0';
        } else {
            runs += tok[0] - '0';
            legal++;
        }
    }
    printf("%lld/%d %d.%d\n", runs, wickets, legal / 6, legal % 6);
    return 0;
}
