#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char s[100010];

void solve(const char* line) {
    /* TODO: keep only letters and digits, ignore case. Print YES if the line reads the same
       both ways, else NO i j with the 1-based places of the first pair that does not match. */
}

int main(void) {
    if (!fgets(s, sizeof s, stdin)) return 0;
    int t = atoi(s);
    for (int i = 0; i < t; i++) {
        if (!fgets(s, sizeof s, stdin)) s[0] = '\0';
        s[strcspn(s, "\r\n")] = '\0';
        solve(s);
    }
    return 0;
}
