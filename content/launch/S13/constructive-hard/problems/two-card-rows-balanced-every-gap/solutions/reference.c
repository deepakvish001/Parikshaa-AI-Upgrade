#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the two rows into first and second, with a zero at the end. */
void card_rows(int k, const char* fixed, char* first, char* second) {
    first[0] = second[0] = fixed[0];
    int length = 1;
    for (int i = 1; i <= k; i++) {
        int keep = second[0] == fixed[i];
        for (int j = 0; j < length; j++) {
            char plain = second[j], turned = plain == 'R' ? 'B' : 'R';
            first[length + j] = keep ? plain : turned;
            second[length + j] = keep ? turned : plain;
            second[j] = first[j];
        }
        length *= 2;
    }
    first[length] = second[length] = 0;
}

int main(void) {
    int k;
    char fixed[32];
    if (scanf("%d %31s", &k, fixed) != 2) return 0;
    char* first = (char*)malloc((1 << k) + 1);
    char* second = (char*)malloc((1 << k) + 1);
    card_rows(k, fixed, first, second);
    printf("%s\n%s\n", first, second);
    free(first);
    free(second);
    return 0;
}
