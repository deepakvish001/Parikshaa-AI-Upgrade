#include <stdio.h>

int main(void) {
    long long ticket;
    char name[32];   /* at most 20 letters, plus room for the ending '\0' */
    if (scanf("%lld %31s", &ticket, name) != 2) return 0;
    printf("%s holds ticket %lld\n", name, ticket);
    return 0;
}
