#include <stdio.h>
#include <string.h>

static int sigs[2000][26];

/* 26 boxes: box 0 counts 'a', box 1 counts 'b', and so on. */
void letter_counts(const char *w, int *count) {
    for (int k = 0; k < 26; k++) count[k] = 0;
    for (int i = 0; w[i] != '\0'; i++) count[w[i] - 'a']++;
}

int main(void) {
    int n;
    char w[32];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%31s", w);
        letter_counts(w, sigs[i]);
    }
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (memcmp(sigs[i], sigs[j], sizeof sigs[i]) == 0) pairs++;
        }
    }
    printf("%lld\n", pairs);
    return 0;
}
