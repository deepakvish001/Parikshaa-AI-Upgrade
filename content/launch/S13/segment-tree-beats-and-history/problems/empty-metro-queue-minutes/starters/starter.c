#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* minutes[j] is {l, r, v}, questions[i] is {p, s, e}. Writes the answers to out. */
void empty_minutes(int n, const int* people, int m, int (*minutes)[3], int k, int (*questions)[3], int* out) {
    /* TODO: your code here */
    for (int i = 0; i < k; i++) out[i] = 0;
}

int main(void) {
    int n, w, d, c, h;
    if (scanf("%d %d %d %d %d", &n, &w, &d, &c, &h) != 5) return 0;
    int m = w * d, k = c * h;
    int* people = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &people[i]);
    int (*minutes)[3] = malloc(m * sizeof(*minutes));
    int (*questions)[3] = malloc(k * sizeof(*questions));
    for (int j = 0; j < w; j++) scanf("%d %d %d", &minutes[j][0], &minutes[j][1], &minutes[j][2]);
    for (int j = w; j < m; j++) memcpy(minutes[j], minutes[j - w], sizeof(minutes[j]));
    for (int i = 0; i < k; i++) {
        if (i % h == 0) {
            scanf("%d %d %d", &questions[i][0], &questions[i][1], &questions[i][2]);
        } else {
            memcpy(questions[i], questions[i - 1], sizeof(questions[i]));
            questions[i][0]++;
        }
    }
    int* out = (int*)malloc(k * sizeof(int));
    empty_minutes(n, people, m, minutes, k, questions, out);
    for (int i = 0; i < k; i++) printf("%d\n", out[i]);
    free(people);
    free(minutes);
    free(questions);
    free(out);
    return 0;
}
