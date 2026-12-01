#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no hash map, so: turn every wall word into its sorted copy (a counting sort over
   26 letters), sort those keys, and for each called word count its key with 2 binary searches. */

static char buf[1300000];
static int pos = 0;

static char* next_word(void) {
    if (scanf("%s", buf + pos) != 1) return NULL;
    char* w = buf + pos;
    pos += (int)strlen(w) + 1;
    return w;
}

static void sort_letters(char* w) {
    int counts[26] = {0};
    int len = (int)strlen(w);
    for (int i = 0; i < len; i++) counts[w[i] - 'a']++;
    int k = 0;
    for (int c = 0; c < 26; c++)
        while (counts[c]-- > 0) w[k++] = (char)('a' + c);
}

static int cmp(const void* a, const void* b) {
    return strcmp(*(char* const*)a, *(char* const*)b);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char** keys = malloc(sizeof(char*) * n);
    for (int i = 0; i < n; i++) {
        keys[i] = next_word();
        sort_letters(keys[i]);
    }
    qsort(keys, n, sizeof(char*), cmp);
    for (int j = 0; j < q; j++) {
        char* call = next_word();
        sort_letters(call);
        /* first index with key >= call, and first index with key > call */
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (strcmp(keys[mid], call) < 0) lo = mid + 1; else hi = mid;
        }
        int first = lo;
        hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (strcmp(keys[mid], call) <= 0) lo = mid + 1; else hi = mid;
        }
        printf("%d\n", lo - first);
    }
    free(keys);
    return 0;
}
