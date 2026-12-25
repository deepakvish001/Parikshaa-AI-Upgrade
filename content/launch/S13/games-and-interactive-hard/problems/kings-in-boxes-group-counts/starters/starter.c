#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char hidden[1100];
int boxes, asked_;

int ask(const int* group, int size) {
    char seen[1100] = {0};
    int kings = 0;
    if (++asked_ > 256) {
        printf("Too many questions\n");
        exit(0);
    }
    for (int i = 0; i < size; i++) {
        if (!seen[group[i]] && hidden[group[i] - 1] == '1') kings++;
        seen[group[i]] = 1;
    }
    return kings;
}

/* Fill kings[0..n-1] with '1' or '0'. Call ask(group, size) at most 256 times. */
void find_kings(int n, char* kings) {
    /* TODO: your code here */
    for (int i = 0; i < n; i++) kings[i] = '0';
}

int main(void) {
    char kings[1100] = {0};
    if (scanf("%d %1050s", &boxes, hidden) != 2) return 0;
    find_kings(boxes, kings);
    kings[boxes] = 0;
    printf("%s\n", kings);
    return 0;
}
