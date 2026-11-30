#include <stdio.h>
#include <string.h>

/* i is where the current run starts; j moves while w[j] is the same letter.
   When j stops, the run is w[i..j-1] with length j - i, and the next run starts at j.
   Strict > keeps the first run on a tie. The letter goes into *best_ch, the length is returned. */
int longest_run(const char *w, char *best_ch) {
    int n = (int)strlen(w);
    int best_len = 0;
    *best_ch = w[0];
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && w[j] == w[i]) j++;
        int length = j - i;
        if (length > best_len) {
            best_len = length;
            *best_ch = w[i];
        }
        i = j;
    }
    return best_len;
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
