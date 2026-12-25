#include <stdio.h>

// Write mark_runs here
int mark_runs(char mark) {
    return 0;
}

// Write badge_for here
char badge_for(int count) {
    return 'A';
}

static char marks[100005];

int main(void) {
    if (scanf("%100000s", marks) != 1) return 0;
    int total = 0, scoring = 0;
    for (int i = 0; marks[i] != '\0'; i++) {
        int v = mark_runs(marks[i]);
        total += v;
        if (v > 0) scoring++;
    }
    printf("%d %c\n", total, badge_for(scoring));
    return 0;
}
