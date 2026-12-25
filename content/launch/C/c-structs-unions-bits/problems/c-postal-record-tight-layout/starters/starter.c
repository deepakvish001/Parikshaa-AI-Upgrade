#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[11];
    int align;
    int size;
    int written;
    long long offset;
} Member;

long long layout(Member m[], int n) {
    // TODO: your code here
    return 0;
}
void arrange(Member m[], int n) {
    // TODO: your code here
}

static Member m[2000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        char type[8];
        int count;
        scanf("%10s %7s %d", m[i].name, type, &count);
        m[i].align = strcmp(type, "char") == 0 ? 1 : strcmp(type, "short") == 0 ? 2 : strcmp(type, "int") == 0 ? 4 : 8;
        m[i].size = m[i].align * count;
        m[i].written = i;
    }
    long long first = layout(m, n);
    arrange(m, n);
    long long second = layout(m, n);
    printf("%lld %lld\n", first, second);
    for (int i = 0; i < n; i++) printf("%s %lld\n", m[i].name, m[i].offset);
    return 0;
}
