#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* start[i], end[i] are request i. Writes 1 (accepted) or 0 for each request to answer. */
void accept_bookings(int n, const int* start, const int* end, int* answer) {
    int* taken_s = (int*)malloc(n * sizeof(int));
    int* taken_e = (int*)malloc(n * sizeof(int));
    int* twice_s = (int*)malloc((2 * n + 1) * sizeof(int));
    int* twice_e = (int*)malloc((2 * n + 1) * sizeof(int));
    int taken = 0, twice = 0, room = 2 * n + 1;
    for (int i = 0; i < n; i++) {
        int s = start[i], e = end[i];
        int fine = 1;
        for (int k = 0; k < twice; k++) {
            if (s < twice_e[k] && twice_s[k] < e) {
                fine = 0;
                break;
            }
        }
        if (fine) {
            for (int k = 0; k < taken; k++) {
                if (s < taken_e[k] && taken_s[k] < e) {
                    if (twice == room) {
                        room *= 2;
                        twice_s = (int*)realloc(twice_s, room * sizeof(int));
                        twice_e = (int*)realloc(twice_e, room * sizeof(int));
                    }
                    twice_s[twice] = s > taken_s[k] ? s : taken_s[k];
                    twice_e[twice] = e < taken_e[k] ? e : taken_e[k];
                    twice++;
                }
            }
            taken_s[taken] = s;
            taken_e[taken] = e;
            taken++;
        }
        answer[i] = fine;
    }
    free(taken_s);
    free(taken_e);
    free(twice_s);
    free(twice_e);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* start = (int*)malloc(n * sizeof(int));
    int* end = (int*)malloc(n * sizeof(int));
    int* answer = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &start[i], &end[i]);
    accept_bookings(n, start, end, answer);
    for (int i = 0; i < n; i++) puts(answer[i] ? "YES" : "NO");
    free(start);
    free(end);
    free(answer);
    return 0;
}
