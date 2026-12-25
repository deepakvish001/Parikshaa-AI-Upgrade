#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes Home's points and Away's points. */
void final_score(const char* events, int* ours, int* theirs) {
    int home = 7, away = 7;
    *ours = 0;
    *theirs = 0;
    for (int i = 0; events[i]; i++) {
        if (events[i] == 'W') {
            away--;
            (*ours)++;
            if (home < 7) home++;
            if (away == 0) {
                *ours += 2;
                away = 7;
            }
        } else {
            home--;
            (*theirs)++;
            if (away < 7) away++;
            if (home == 0) {
                *theirs += 2;
                home = 7;
            }
        }
    }
}

int main(void) {
    static char events[100005];
    if (scanf("%100004s", events) != 1) return 0;
    int ours, theirs;
    final_score(events, &ours, &theirs);
    printf("%d %d\n", ours, theirs);
    return 0;
}
