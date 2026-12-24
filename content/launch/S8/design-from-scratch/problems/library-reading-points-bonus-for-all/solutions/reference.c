#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long given;
    long long* base;
    char* member;
} PointsBook;

void book_init(PointsBook* b) {
    b->given = 0;
    b->base = (long long*)calloc(100001, sizeof(long long));
    b->member = (char*)calloc(100001, 1);
}

void book_join(PointsBook* b, int id, int points) {
    b->member[id] = 1;
    b->base[id] = points - b->given;
}

void book_bonus(PointsBook* b, int d) {
    b->given += d;
}

long long book_get(PointsBook* b, int id) {
    return b->member[id] ? b->base[id] + b->given : -1;
}

long long book_leave(PointsBook* b, int id) {
    if (!b->member[id]) return -1;
    b->member[id] = 0;
    return b->base[id] + b->given;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    PointsBook book;
    book_init(&book);
    while (q--) {
        char op[8];
        int x, points;
        scanf("%7s %d", op, &x);
        if (op[0] == 'j') {
            scanf("%d", &points);
            book_join(&book, x, points);
        } else if (op[0] == 'b') {
            book_bonus(&book, x);
        } else if (op[0] == 'g') {
            printf("%lld\n", book_get(&book, x));
        } else {
            printf("%lld\n", book_leave(&book, x));
        }
    }
    return 0;
}
