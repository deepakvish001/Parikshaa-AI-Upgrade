#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int gen, age, parent;
} Person;

static int by_gen_age(const void* a, const void* b) {
    const Person* x = (const Person*)a;
    const Person* y = (const Person*)b;
    if (x->gen != y->gen) return x->gen - y->gen;
    return (x->age > y->age) - (x->age < y->age);
}

int closest_ages(int n, const int* parent, const int* age) {
    Person* p = (Person*)calloc(n + 1, sizeof(Person));
    for (int i = 1; i <= n; i++) {
        p[i].parent = parent[i];
        p[i].age = age[i];
        p[i].gen = i > 1 ? p[parent[i]].gen + 1 : 0;
    }
    qsort(p + 1, n, sizeof(Person), by_gen_age);
    int best = -1;
    for (int i = 2; i <= n; i++) {
        if (p[i - 1].gen == p[i].gen && p[i - 1].parent != p[i].parent) {
            int d = p[i].age - p[i - 1].age;
            if (best < 0 || d < best) best = d;
        }
    }
    free(p);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* age = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) if (scanf("%d", &age[i]) != 1) return 0;
    for (int i = 2; i <= n; i++) if (scanf("%d", &parent[i]) != 1) return 0;
    printf("%d\n", closest_ages(n, parent, age));
    free(age);
    free(parent);
    return 0;
}
