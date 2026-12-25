#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pile[i] is the roll number of the sheet at place i from the top. Writes the passes and the looks. */
void sheet_passes(int n, const int* pile, long long* passes, long long* looks) {
    int* place = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) place[pile[i]] = i + 1;
    long long count = 1;
    int step = 1, at = 0;
    for (int roll = 1; roll <= n; roll++) {
        if ((step > 0 && place[roll] < at) || (step < 0 && place[roll] > at)) {
            count++;
            step = -step;
        }
        at = place[roll];
    }
    *passes = count;
    *looks = (count - 1) * n + (step > 0 ? at : n + 1 - at);
    free(place);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* pile = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &pile[i]);
    long long passes, looks;
    sheet_passes(n, pile, &passes, &looks);
    printf("%lld %lld\n", passes, looks);
    free(pile);
    return 0;
}
