#include <stdio.h>
#include <string.h>

static int key[20001], p[20001];

int main(void) {
    int n;
    char name[16];
    if (scanf("%d", &n) != 1) return 0;
    for (int r = 1; r <= n; r++) scanf("%d %15s", &key[r], name); /* the names do not matter */
    for (int x = 1; x <= n; x++) scanf("%d", &p[x]);
    const char *answer = "YES";
    /* Check 1, sorted: NOT_SORTED wins, so it goes first. */
    for (int x = 1; x < n; x++) {
        if (key[p[x]] > key[p[x + 1]]) {
            answer = "NO NOT_SORTED";
            break;
        }
    }
    /* Check 2, stable: neighbours with equal keys keep their input order. */
    if (strcmp(answer, "YES") == 0) {
        for (int x = 1; x < n; x++) {
            if (key[p[x]] == key[p[x + 1]] && p[x] > p[x + 1]) {
                answer = "NO NOT_STABLE";
                break;
            }
        }
    }
    printf("%s\n", answer);
    return 0;
}
