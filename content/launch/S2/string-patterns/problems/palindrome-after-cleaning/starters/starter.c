#include <stdio.h>
#include <string.h>

/* Return 1 if line reads the same both ways when you keep only letters and digits
   and treat a capital and its small letter as equal, else 0. Spaces and punctuation are ignored. */
int is_clean_palindrome(const char *line) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    static char line[100010];
    if (!fgets(line, sizeof line, stdin)) return 0;
    int t;
    sscanf(line, "%d", &t);
    while (t--) {
        if (!fgets(line, sizeof line, stdin)) break;
        line[strcspn(line, "\r\n")] = '\0';
        printf("%s\n", is_clean_palindrome(line) ? "YES" : "NO");
    }
    return 0;
}
