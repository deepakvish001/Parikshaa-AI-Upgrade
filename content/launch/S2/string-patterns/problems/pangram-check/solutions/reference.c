#include <stdio.h>
#include <string.h>

/* seen[c] says "letter c is already in the line". A capital is first turned into its small
   letter, so A and a fill the same box. Anything that is not a letter is skipped.
   found grows only the first time a box is filled, so a repeated letter is counted once. */
int count_missing(const char *line) {
    int seen[26] = {0};
    int found = 0;
    for (int i = 0; line[i]; i++) {
        char ch = line[i];
        if (ch >= 'A' && ch <= 'Z') ch = (char)(ch - 'A' + 'a');
        if (ch >= 'a' && ch <= 'z') {
            int c = ch - 'a';
            if (!seen[c]) {
                seen[c] = 1;
                found++;
            }
        }
    }
    return 26 - found;
}

int main(void) {
    static char line[100010];
    if (!fgets(line, sizeof line, stdin)) return 0;
    line[strcspn(line, "\r\n")] = '\0';
    int missing = count_missing(line);
    if (missing == 0) printf("YES\n");
    else printf("%d\n", missing);
    return 0;
}
