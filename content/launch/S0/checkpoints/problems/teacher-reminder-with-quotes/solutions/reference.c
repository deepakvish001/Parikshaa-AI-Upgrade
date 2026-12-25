#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char name[32]; if (scanf("%31s", name) != 1) return 0;   // the student's name is already read
    int k; if (scanf("%d", &k) != 1) return 0;   // the number of charts is already read

    printf("Ma'am said: \"%s, bring %d charts.\"\n", name, k);
    return 0;
}
