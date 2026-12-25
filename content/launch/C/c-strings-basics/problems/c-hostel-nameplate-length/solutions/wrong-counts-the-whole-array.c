#include <stdio.h>

int name_length(const char *s) {
    int n = 0;
    for (int i = 0; i < 41; i++)
        if (s[i] != '\0') n++;
    return n;
}

int main(void) {
    char name[41] = {0};
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t-- > 0) {
        if (scanf("%40s", name) != 1) return 0;
        printf("%d\n", name_length(name));
    }
    return 0;
}
