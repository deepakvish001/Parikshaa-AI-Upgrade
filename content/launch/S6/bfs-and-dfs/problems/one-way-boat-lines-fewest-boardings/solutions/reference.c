#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Line i holds islands list[first[i]] .. list[first[i+1]-1] in sailing order. Returns the fewest boardings or -1. */
int fewest_boats(int n, int count, const int* first, const int* list) {
    int total = first[count];
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((total + 1) * sizeof(int));
    int* line_of = malloc((total + 1) * sizeof(int));
    int* limit = malloc((count + 1) * sizeof(int));
    int* boards = malloc((n + 1) * sizeof(int));
    int* order = malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = boards[i] = -1;
    for (int i = 0; i < count; i++) {
        limit[i] = first[i + 1];
        for (int p = first[i]; p < first[i + 1]; p++) {
            line_of[p] = i;
            nxt[p] = head[list[p]];
            head[list[p]] = p;
        }
    }
    boards[1] = 0;
    order[0] = 1;
    int size = 1;
    for (int at = 0; at < size; at++) {
        int x = order[at];
        for (int p = head[x]; p >= 0; p = nxt[p]) {
            int i = line_of[p];
            for (int q = p + 1; q < limit[i]; q++) {
                int y = list[q];
                if (boards[y] < 0) {
                    boards[y] = boards[x] + 1;
                    order[size++] = y;
                }
            }
            if (p < limit[i]) limit[i] = p;
        }
    }
    int answer = boards[n];
    free(head); free(nxt); free(line_of); free(limit); free(boards); free(order);
    return answer;
}

int main(void) {
    int n, count;
    if (scanf("%d %d", &n, &count) != 2) return 0;
    int* first = malloc((count + 1) * sizeof(int));
    int* list = malloc(60005 * sizeof(int));
    first[0] = 0;
    for (int i = 0; i < count; i++) {
        int c;
        scanf("%d", &c);
        first[i + 1] = first[i] + c;
        for (int p = first[i]; p < first[i + 1]; p++) scanf("%d", &list[p]);
    }
    printf("%d\n", fewest_boats(n, count, first, list));
    free(first); free(list);
    return 0;
}
