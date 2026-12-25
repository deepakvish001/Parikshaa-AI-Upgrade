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

static long long roundUp(long long pos, int a) {
    return (pos + a - 1) / a * a;
}

long long layout(Member m[], int n) {
    long long pos = 0;
    int big = 1;
    for (int i = 0; i < n; i++) {
        pos = roundUp(pos, m[i].align);
        m[i].offset = pos;
        pos += m[i].size;
        if (m[i].align > big) big = m[i].align;
    }
    return roundUp(pos, big);
}

static int before(const void *x, const void *y) {
    const Member *a = x, *b = y;
    if (a->align != b->align) return b->align - a->align;
    return strcmp(a->name, b->name);
}

void arrange(Member m[], int n) {
    qsort(m, n, sizeof m[0], before);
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
