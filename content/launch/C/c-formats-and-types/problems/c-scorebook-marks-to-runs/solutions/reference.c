#include <stdio.h>

int mark_runs(char mark) {
    if (mark >= '0' && mark <= '9') return mark - '0';
    if (mark >= 'a' && mark <= 'z') return mark - 'a' + 1;
    if (mark == 'W') return -5;
    return 0;
}

char badge_for(int count) {
    return (char)('A' + count % 26);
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
