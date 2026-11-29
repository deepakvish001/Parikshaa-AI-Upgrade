#include <stdio.h>

struct Student {
    char name[21];
    int marks;
};

static struct Student cls[20000];
static int idx[20000];

/* Write the index of every student whose marks are at least p into idx, in input order.
   Return how many you wrote. */
int pass_indexes(const struct Student *cls, int n, int p, int *idx) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n, p;
    if (scanf("%d %d", &n, &p) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%20s %d", cls[i].name, &cls[i].marks);
    int k = pass_indexes(cls, n, p, idx);
    for (int j = 0; j < k; j++) printf("%s\n", cls[idx[j]].name);
    if (k == 0) printf("NONE\n");
    printf("%d\n", k);
    return 0;
}
