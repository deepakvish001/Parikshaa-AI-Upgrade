#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef char Name[8];

static int by_name(const void* a, const void* b) {
    return strcmp((const char*)a, (const char*)b);
}

static int by_pair(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    if (x[0] != y[0]) return x[0] - y[0];
    return x[1] - y[1];
}
/* from[i] to to[i] is one ticket. Write the n + 1 stop names into route. */
void plan_trip(int n, Name* from, Name* to, Name* route) {
    Name* names = (Name*)malloc(sizeof(Name) * (2 * n + 1));
    int total = 0;
    strcpy(names[total++], "depot");
    for (int i = 0; i < n; i++) {
        strcpy(names[total++], from[i]);
        strcpy(names[total++], to[i]);
    }
    qsort(names, total, sizeof(Name), by_name);
    int kinds = 0;
    for (int i = 0; i < total; i++) {
        if (kinds == 0 || strcmp(names[kinds - 1], names[i]) != 0) {
            memmove(names[kinds++], names[i], sizeof(Name));
        }
    }
    int (*edge)[2] = malloc(sizeof(int[2]) * n);
    for (int i = 0; i < n; i++) {
        edge[i][0] = (int)((Name*)bsearch(from[i], names, kinds, sizeof(Name), by_name) - names);
        edge[i][1] = (int)((Name*)bsearch(to[i], names, kinds, sizeof(Name), by_name) - names);
    }
    qsort(edge, n, sizeof(int[2]), by_pair);
    int* next_ticket = (int*)calloc(kinds + 1, sizeof(int));
    int* last_ticket = (int*)calloc(kinds + 1, sizeof(int));
    for (int i = 0; i < n; i++) last_ticket[edge[i][0]] = i + 1;
    for (int i = n - 1; i >= 0; i--) next_ticket[edge[i][0]] = i;
    int* stack = (int*)malloc(sizeof(int) * (n + 2));
    int top = 0, place = n;
    stack[top++] = (int)((Name*)bsearch("depot", names, kinds, sizeof(Name), by_name) - names);
    while (top > 0) {
        int here = stack[top - 1];
        if (next_ticket[here] < last_ticket[here]) {
            stack[top++] = edge[next_ticket[here]++][1];
        } else {
            strcpy(route[place--], names[here]);
            top--;
        }
    }
    free(names);
    free(edge);
    free(next_ticket);
    free(last_ticket);
    free(stack);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Name* from = (Name*)malloc(sizeof(Name) * n);
    Name* to = (Name*)malloc(sizeof(Name) * n);
    Name* route = (Name*)malloc(sizeof(Name) * (n + 1));
    for (int i = 0; i < n; i++) {
        if (scanf("%7s %7s", from[i], to[i]) != 2) return 0;
    }
    plan_trip(n, from, to, route);
    for (int i = 0; i <= n; i++) printf("%s%s", i ? " " : "", route[i]);
    printf("\n");
    free(from);
    free(to);
    free(route);
    return 0;
}
