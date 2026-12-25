#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 16)
static char keys[SLOTS][17];
static int values[SLOTS];

static int slot_of(const char* word) {
    unsigned h = 2166136261u;
    for (int i = 0; word[i]; i++) h = (h ^ (unsigned char)word[i]) * 16777619u;
    int at = h & (SLOTS - 1);
    while (keys[at][0] && strcmp(keys[at], word) != 0) at = (at + 1) & (SLOTS - 1);
    return at;
}

static int by_length(const void* a, const void* b) {
    return (int)strlen((const char*)a) - (int)strlen((const char*)b);
}
/* words holds n lowercase strings. Return the length of the longest chain. */
int longest_chain(int n, char words[][17]) {
    qsort(words, n, 17, by_length);
    int answer = 0;
    for (int i = 0; i < n; i++) {
        int size = strlen(words[i]), length = 1;
        for (int cut = 0; cut < size; cut++) {
            char shorter[17];
            memcpy(shorter, words[i], cut);
            strcpy(shorter + cut, words[i] + cut + 1);
            if (!shorter[0]) continue;
            int at = slot_of(shorter);
            if (keys[at][0] && values[at] + 1 > length) length = values[at] + 1;
        }
        int at = slot_of(words[i]);
        strcpy(keys[at], words[i]);
        values[at] = length;
        if (length > answer) answer = length;
    }
    return answer;
}

int main(void) {
    static char words[20000][17];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%16s", words[i]);
    printf("%d\n", longest_chain(n, words));
    return 0;
}
