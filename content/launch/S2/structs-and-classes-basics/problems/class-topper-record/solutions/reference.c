#include <stdio.h>

struct Student {
    char name[21];
    int marks;
};

static struct Student cls[20000];

/* Keep the index of the best record. Strict > keeps the first one on a tie. */
int topper_index(const struct Student *cls, int n) {
    int best = 0;
    for (int i = 1; i < n; i++) {
        if (cls[i].marks > cls[best].marks) best = i;
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%20s %d", cls[i].name, &cls[i].marks);
    int b = topper_index(cls, n);
    printf("%s %d\n", cls[b].name, cls[b].marks);
    return 0;
}
