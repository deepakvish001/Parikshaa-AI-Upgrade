#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* left[v] and right[v] are the assistants of v (0 for none). nxt has n + 1 zeros; fill it. */
void neighbours(int n, const int* left, const int* right, int* nxt) {
    int head = 1;
    while (head) {
        int first = 0, last = 0;
        for (int person = head; person; person = nxt[person]) {
            int kids[2] = {left[person], right[person]};
            for (int k = 0; k < 2; k++) {
                int child = kids[k];
                if (!child) continue;
                if (last) nxt[last] = child;
                else first = child;
                last = child;
            }
        }
        head = first;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    for (int v = 1; v <= n; v++) scanf("%d %d", &left[v], &right[v]);
    neighbours(n, left, right, nxt);
    for (int v = 1; v <= n; v++) printf(v == n ? "%d\n" : "%d ", nxt[v]);
    free(left);
    free(right);
    free(nxt);
    return 0;
}
