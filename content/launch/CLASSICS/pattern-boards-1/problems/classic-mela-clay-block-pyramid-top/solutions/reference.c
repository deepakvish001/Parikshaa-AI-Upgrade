#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char above[5][5][6];
static int ways[5][5];
static unsigned char failed[9][400000];

static int code_of(const char* row, int len) {
    int code = 0;
    for (int i = 0; i < len; i++) code = code * 5 + (row[i] - 'A');
    return code;
}

static int build(const char* row, int len);

static int place(const char* row, int len, int i, char* higher) {
    if (i + 1 == len) return build(higher, len - 1);
    int a = row[i] - 'A', b = row[i + 1] - 'A';
    for (int k = 0; k < ways[a][b]; k++) {
        higher[i] = above[a][b][k];
        if (place(row, len, i + 1, higher)) return 1;
    }
    return 0;
}

static int build(const char* row, int len) {
    if (len == 1) return 1;
    int code = code_of(row, len);
    if (failed[len][code]) return 0;
    char higher[9];
    if (place(row, len, 0, higher)) return 1;
    failed[len][code] = 1;
    return 0;
}

/* rules are strings "xyz". Return 1 if a top of one block can be reached, else 0. */
int can_top(const char* bottom, int m, char rules[][4]) {
    for (int i = 0; i < m; i++) {
        int a = rules[i][0] - 'A', b = rules[i][1] - 'A';
        above[a][b][ways[a][b]++] = rules[i][2];
    }
    return build(bottom, (int)strlen(bottom));
}

int main(void) {
    char bottom[16];
    char rules[130][4];
    int m;
    if (scanf("%15s %d", bottom, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%3s", rules[i]);
    printf("%s\n", can_top(bottom, m, rules) ? "YES" : "NO");
    return 0;
}
