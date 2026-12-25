#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int v1, v2; char c1, c2; } Top;

static void push(Top* t, int value, char letter) {
    if (value > t->v1) {
        if (letter != t->c1) { t->v2 = t->v1; t->c2 = t->c1; }
        t->v1 = value;
        t->c1 = letter;
    } else if (value > t->v2 && letter != t->c1) {
        t->v2 = value;
        t->c2 = letter;
    }
}

int varied_plan(const int* score, const char* a, const char* b) {
    static Top column[1100];
    int n = strlen(a), m = strlen(b), answer = 0;
    memset(column, 0, sizeof(column));
    for (int i = 0; i < n; i++) {
        Top left = {0, 0, 0, 0};
        for (int j = 0; j < m; j++) {
            Top old = column[j];
            int value = 0;
            if (a[i] == b[j]) value = score[a[i] - 'a'] + (left.c1 != a[i] ? left.v1 : left.v2);
            push(&left, old.v1, old.c1);
            push(&left, old.v2, old.c2);
            if (value) push(&column[j], value, a[i]);
            if (value > answer) answer = value;
        }
    }
    return answer;
}

int main(void) {
    static char a[1100], b[1100];
    int score[26];
    for (int i = 0; i < 26; i++) if (scanf("%d", &score[i]) != 1) return 0;
    if (scanf("%1099s %1099s", a, b) != 2) return 0;
    printf("%d\n", varied_plan(score, a, b));
    return 0;
}
