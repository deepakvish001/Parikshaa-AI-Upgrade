#include <stdio.h>
#include <string.h>

static char s[100005];

/* 0 = capital letter, 1 = small letter, 2 = digit, 3 = anything else (spaces too). */
int group_of(char c) {
    if (c >= 'A' && c <= 'Z') return 0;
    if (c >= 'a' && c <= 'z') return 1;
    if (c >= '0' && c <= '9') return 2;
    return 3;
}

void count_groups(const char *s, int cnt[4]) {
    for (int g = 0; g < 4; g++) cnt[g] = 0;
    for (int i = 0; s[i] != '\0'; i++) cnt[group_of(s[i])]++;
}

int main(void) {
    int cnt[4];
    if (fgets(s, sizeof s, stdin) == NULL) return 0;
    s[strcspn(s, "\r\n")] = '\0';
    count_groups(s, cnt);
    printf("%d %d %d %d\n", cnt[0], cnt[1], cnt[2], cnt[3]);
    return 0;
}
