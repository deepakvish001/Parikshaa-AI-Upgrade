#include <stdio.h>

struct Student {
    int roll;
    char name[21];
    int marks;
};

static struct Student cls[2000];

/* Index of the student with this roll number, or -1 if there is none. */
int find_roll(const struct Student *cls, int n, int roll) {
    for (int i = 0; i < n; i++) {
        if (cls[i].roll == roll) return i;
    }
    return -1;
}

/* 1 + the number of students with strictly more marks. Equal marks share a rank. */
int rank_of(const struct Student *cls, int n, int idx) {
    int more = 0;
    for (int j = 0; j < n; j++) {
        if (cls[j].marks > cls[idx].marks) more++;
    }
    return more + 1;
}

int main(void) {
    int n, q;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %20s %d", &cls[i].roll, cls[i].name, &cls[i].marks);
    scanf("%d", &q);
    for (int k = 0; k < q; k++) {
        int roll;
        scanf("%d", &roll);
        int at = find_roll(cls, n, roll);
        if (at == -1) printf("NOT FOUND\n");
        else printf("%s %d\n", cls[at].name, rank_of(cls, n, at));
    }
    return 0;
}
