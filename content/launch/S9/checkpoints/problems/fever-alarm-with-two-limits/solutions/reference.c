#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* t[0..n-1] are the readings. Writes the number of episodes and the longest episode. */
void watch_alarm(int n, int high, int low, const int* t, int* episodes, int* longest) {
    int on = 0, run = 0, count = 0, best = 0;
    for (int i = 0; i < n; i++) {
        if (!on && t[i] >= high) {
            on = 1;
            count++;
        } else if (on && t[i] <= low) {
            on = 0;
        }
        run = on ? run + 1 : 0;
        if (run > best) best = run;
    }
    *episodes = count;
    *longest = best;
}

int main(void) {
    int n, high, low;
    if (scanf("%d %d %d", &n, &high, &low) != 3) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    int episodes, longest;
    watch_alarm(n, high, low, t, &episodes, &longest);
    printf("%d %d\n", episodes, longest);
    free(t);
    return 0;
}
