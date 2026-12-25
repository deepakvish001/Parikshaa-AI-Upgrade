#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void starts(const char* plan, int n, int back, const char* flown, const int* fail, int* first, int* last) {
    int have = 0;
    *first = -1;
    *last = -1;
    for (int i = 0; i < 2 * n; i++) {
        char c = back ? plan[n - 1 - i % n] : plan[i % n];
        if (back && c != 'S') c = c == 'L' ? 'R' : 'L';
        while (have && c != flown[have]) have = fail[have - 1];
        if (c == flown[have]) have++;
        if (have == n) {
            if (i - n + 1 < n) {
                if (*first < 0) *first = i - n + 1;
                *last = i - n + 1;
            }
            have = fail[have - 1];
        }
    }
}
/* Write "F k", "B k" or "NO" into answer. */
void match_circuit(const char* plan, const char* flown, char* answer) {
    int n = (int)strlen(plan);
    int* fail = (int*)calloc(n, sizeof(int));
    for (int i = 1, k = 0; i < n; i++) {
        while (k && flown[i] != flown[k]) k = fail[k - 1];
        if (flown[i] == flown[k]) k++;
        fail[i] = k;
    }
    int first, last;
    starts(plan, n, 0, flown, fail, &first, &last);
    if (first >= 0) {
        sprintf(answer, "F %d", first);
    } else {
        starts(plan, n, 1, flown, fail, &first, &last);
        if (last >= 0) sprintf(answer, "B %d", n - 1 - last);
        else strcpy(answer, "NO");
    }
    free(fail);
}

int main(void) {
    static char plan[200005], flown[200005];
    if (scanf("%200000s %200000s", plan, flown) != 2) return 0;
    char answer[32];
    match_circuit(plan, flown, answer);
    printf("%s\n", answer);
    return 0;
}
