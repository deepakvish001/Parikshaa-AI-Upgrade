#include <stdio.h>

struct Student {
    char name[21];
    int marks;
};

static struct Student cls[20000];

/* Return the index of the student with the highest marks.
   On a tie, return the index of the first such student. */
int topper_index(const struct Student *cls, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%20s %d", cls[i].name, &cls[i].marks);
    int b = topper_index(cls, n);
    printf("%s %d\n", cls[b].name, cls[b].marks);
    return 0;
}
