#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int day, here;
    int* stamp;
    int* first;
} AttendanceSheet;

void sheet_init(AttendanceSheet* s) {
    s->day = 1;
    s->here = 0;
    s->stamp = (int*)calloc(1000001, sizeof(int));
    s->first = (int*)calloc(1000001, sizeof(int));
}

int punch(AttendanceSheet* s, int id, int minute) {
    (void)s;
    (void)id;
    (void)minute;
    return -1;
}

int when(AttendanceSheet* s, int id) {
    (void)s;
    (void)id;
    return -1;
}

int present(AttendanceSheet* s) {
    (void)s;
    return 0;
}

void new_day(AttendanceSheet* s) {
    (void)s;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    AttendanceSheet sheet;
    sheet_init(&sheet);
    while (q--) {
        char op[10];
        int id, minute;
        scanf("%9s", op);
        if (strcmp(op, "punch") == 0) {
            scanf("%d %d", &id, &minute);
            printf("%d\n", punch(&sheet, id, minute));
        } else if (strcmp(op, "when") == 0) {
            scanf("%d", &id);
            printf("%d\n", when(&sheet, id));
        } else if (strcmp(op, "present") == 0) {
            printf("%d\n", present(&sheet));
        } else {
            new_day(&sheet);
        }
    }
    return 0;
}
