#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* names are in the order the students come. Writes one number for each into typed. */
void letters_typed(int n, char** names, int* typed) {
    long total = 1;
    for (int k = 0; k < n; k++) total += strlen(names[k]);
    int* child = (int*)calloc(total * 26, sizeof(int));
    int* pass = (int*)calloc(total, sizeof(int));
    int used = 1;
    for (int k = 0; k < n; k++) {
        int node = 0;
        for (char* p = names[k]; *p; p++) {
            long at = (long)node * 26 + *p - 'a';
            if (!child[at]) child[at] = used++;
            node = child[at];
            pass[node]++;
        }
    }
    for (int k = 0; k < n; k++) {
        int node = 0, stop = 0, i = 0;
        for (char* p = names[k]; *p; p++) {
            node = child[(long)node * 26 + *p - 'a'];
            pass[node]--;
            i++;
            if (!stop && pass[node] == 0) stop = i;
        }
        typed[k] = stop ? stop : i;
    }
    free(child);
    free(pass);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** names = (char**)malloc(n * sizeof(char*));
    static char buffer[300005];
    for (int i = 0; i < n; i++) {
        scanf("%300000s", buffer);
        names[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(names[i], buffer);
    }
    int* typed = (int*)malloc(n * sizeof(int));
    letters_typed(n, names, typed);
    for (int i = 0; i < n; i++) printf("%d%c", typed[i], i + 1 < n ? ' ' : '\n');
    for (int i = 0; i < n; i++) free(names[i]);
    free(names);
    free(typed);
    return 0;
}
