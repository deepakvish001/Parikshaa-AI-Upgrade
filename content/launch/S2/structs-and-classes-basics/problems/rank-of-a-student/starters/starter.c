#include <stdio.h>

struct Student {
    int roll;
    char name[21];
    int marks;
};

static struct Student cls[2000];

/* Return the index of the student with this roll number.
   Return -1 if no student has this roll number. */
int find_roll(const struct Student *cls, int n, int roll) {
    /* TODO: your code here */
    return -1;
}

/* Return the rank of cls[idx]: 1 + the number of students with strictly more marks. */
int rank_of(const struct Student *cls, int n, int idx) {
    /* TODO: your code here */
    return 1;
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
