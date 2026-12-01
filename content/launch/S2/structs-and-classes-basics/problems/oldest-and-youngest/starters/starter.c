#include <stdio.h>

struct Person {
    char name[21];
    int age;
};

static struct Person people[20000];

/* Set *old to the index of the oldest person and *young to the index of the youngest.
   On a tie, use the first such person. */
void oldest_and_youngest(const struct Person *people, int n, int *old, int *young) {
    *old = 0;
    *young = 0;
    /* TODO: your code here */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%20s %d", people[i].name, &people[i].age);
    int old, young;
    oldest_and_youngest(people, n, &old, &young);
    printf("%s\n%s\n", people[old].name, people[young].name);
    return 0;
}
