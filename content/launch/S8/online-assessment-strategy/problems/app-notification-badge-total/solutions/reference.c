#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the badge number after each event into shown. */
void badge_totals(int k, int q, const char* kind, const int* app, int* shown) {
    int* unread = (int*)calloc(k + 1, sizeof(int));
    char* muted = (char*)calloc(k + 1, 1);
    int total = 0;
    for (int i = 0; i < q; i++) {
        int a = app[i];
        if (!muted[a]) total -= unread[a];
        if (kind[i] == 'P') unread[a]++;
        else if (kind[i] == 'R') unread[a] = 0;
        else muted[a] = !muted[a];
        if (!muted[a]) total += unread[a];
        shown[i] = total;
    }
    free(unread);
    free(muted);
}

int main(void) {
    int k, q;
    if (scanf("%d %d", &k, &q) != 2) return 0;
    char* kind = (char*)malloc(q);
    int* app = (int*)malloc(q * sizeof(int));
    int* shown = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < q; i++) scanf(" %c %d", &kind[i], &app[i]);
    badge_totals(k, q, kind, app, shown);
    for (int i = 0; i < q; i++) printf("%d\n", shown[i]);
    free(kind);
    free(app);
    free(shown);
    return 0;
}
