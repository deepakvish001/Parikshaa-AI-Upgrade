#include <stdio.h>
#include <string.h>

/* Put the letter of the longest run of one letter in w into *best_ch and return the run's length.
   If two runs are equally long, use the one that comes first. */
int longest_run(const char *w, char *best_ch) {
    /* TODO: your code here */
    *best_ch = '?';
    return 0;
}

int main(void) {
    static char w[100005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        if (scanf("%100004s", w) != 1) break;
        char ch;
        int len = longest_run(w, &ch);
        printf("%c %d\n", ch, len);
    }
    return 0;
}
