#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int v[26]; } Key;

static int compare_keys(const void* a, const void* b) {
    return memcmp(a, b, sizeof(Key));
}
/* Return the number of pairs i < j of matching cards. */
long long matching_pairs(int n, char** words) {
    Key* keys = (Key*)malloc(n * sizeof(Key));
    for (int w = 0; w < n; w++) {
        int counts[26] = {0};
        for (const char* p = words[w]; *p; p++) counts[*p - 'a']++;
        int best = 0;
        for (int s = 1; s < 26; s++) {
            for (int t = 0; t < 26; t++) {
                int a = counts[(s + t) % 26], b = counts[(best + t) % 26];
                if (a != b) {
                    if (a > b) best = s;
                    break;
                }
            }
        }
        for (int t = 0; t < 26; t++) keys[w].v[t] = counts[(best + t) % 26];
    }
    qsort(keys, n, sizeof(Key), compare_keys);
    long long pairs = 0, run = 0;
    for (int w = 0; w < n; w++) {
        run = (w > 0 && compare_keys(&keys[w], &keys[w - 1]) == 0) ? run + 1 : 0;
        pairs += run;
    }
    free(keys);
    return pairs;
}

int main(void) {
    static char buffer[300005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** words = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        scanf("%300004s", buffer);
        words[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(words[i], buffer);
    }
    printf("%lld\n", matching_pairs(n, words));
    return 0;
}
