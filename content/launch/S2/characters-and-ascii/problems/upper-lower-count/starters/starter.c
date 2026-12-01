#include <stdio.h>
#include <string.h>

static char s[100005];

/* Return 0 for a capital letter, 1 for a small letter, 2 for a digit, 3 for anything else. */
int group_of(char c) {
    /* TODO: your code here */
    return 3;
}

/* Fill cnt with 4 counts: capitals, small letters, digits, others. */
void count_groups(const char *s, int cnt[4]) {
    for (int g = 0; g < 4; g++) cnt[g] = 0;
    /* TODO: your code here */
}

int main(void) {
    int cnt[4];
    if (fgets(s, sizeof s, stdin) == NULL) return 0;
    s[strcspn(s, "\r\n")] = '\0';
    count_groups(s, cnt);
    printf("%d %d %d %d\n", cnt[0], cnt[1], cnt[2], cnt[3]);
    return 0;
}
