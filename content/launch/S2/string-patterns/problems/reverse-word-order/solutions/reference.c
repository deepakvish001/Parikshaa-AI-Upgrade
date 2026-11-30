#include <stdio.h>
#include <string.h>

static int starts[100005], lens[100005];

/* Write into r the words of line from the last to the first, with one space between words. */
void reverse_words(const char *line, char *r) {
    int count = 0, i = 0;
    while (line[i] != '\0') {
        if (line[i] == ' ') { i++; continue; }
        int j = i;
        while (line[j] != '\0' && line[j] != ' ') j++;
        starts[count] = i;
        lens[count] = j - i;
        count++;
        i = j;
    }
    int pos = 0;
    for (int k = count - 1; k >= 0; k--) {
        if (pos > 0) r[pos++] = ' ';
        memcpy(r + pos, line + starts[k], lens[k]);
        pos += lens[k];
    }
    r[pos] = '\0';
}

int main(void) {
    static char line[100010], r[100010];
    if (!fgets(line, sizeof line, stdin)) return 0;
    line[strcspn(line, "\r\n")] = '\0';
    reverse_words(line, r);
    printf("%s\n", r);
    return 0;
}
