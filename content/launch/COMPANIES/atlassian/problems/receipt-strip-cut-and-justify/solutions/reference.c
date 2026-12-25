#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char line_[128];
static const char* at_[128];
static int len_[128], dash_[128], count_ = 0;
static void flush_(int w, int last) {
    int letters = 0, gaps = count_ - 1, pos = 0;
    for (int i = 0; i < count_; i++) letters += len_[i] + dash_[i];
    int spread = !last && gaps > 0;
    for (int i = 0; i < count_; i++) {
        memcpy(line_ + pos, at_[i], len_[i]);
        pos += len_[i];
        if (dash_[i]) line_[pos++] = '-';
        if (i < gaps) {
            int d = spread ? (w - letters) / gaps + (i < (w - letters) % gaps ? 1 : 0) : 1;
            while (d-- > 0) line_[pos++] = '.';
        }
    }
    while (pos < w) line_[pos++] = '.';
    line_[pos] = 0;
    puts(line_);
    count_ = 0;
}
/* Print the lines of the strip, each exactly w characters. */
void print_strip(int w, int n, char** words) {
    int used = 0;
    for (int t = 0; t < n; t++) {
        const char* word = words[t];
        int total = (int)strlen(word), start = 0;
        while (1) {
            int rest = total - start;
            int need = count_ == 0 ? rest : used + 1 + rest;
            if (need <= w) {
                at_[count_] = word + start;
                len_[count_] = rest;
                dash_[count_++] = 0;
                used = need;
                break;
            }
            int room = count_ == 0 ? w : w - used - 1;
            if (room >= 3) {
                at_[count_] = word + start;
                len_[count_] = room - 1;
                dash_[count_++] = 1;
                start += room - 1;
            }
            flush_(w, 0);
            used = 0;
        }
    }
    flush_(w, 1);
}

int main(void) {
    int n, w;
    if (scanf("%d %d", &n, &w) != 2) return 0;
    char** words = (char**)malloc(n * sizeof(char*));
    char* pool = (char*)malloc(400000);
    char* at = pool;
    for (int i = 0; i < n; i++) {
        scanf("%s", at);
        words[i] = at;
        at += strlen(at) + 1;
    }
    print_strip(w, n, words);
    free(words);
    free(pool);
    return 0;
}
