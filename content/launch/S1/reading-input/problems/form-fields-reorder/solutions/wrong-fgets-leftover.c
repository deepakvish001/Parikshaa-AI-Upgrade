#include <stdio.h>
#include <string.h>

int main(void) {
    char city[32], name[64];
    int pin;
    if (scanf("%31s %d", city, &pin) != 2) return 0;
    if (fgets(name, sizeof name, stdin) == NULL) return 0;   /* gets only the "\n" left after the PIN */
    name[strcspn(name, "\n")] = '\0';
    printf("%s, %s - %d\n", name, city, pin);
    return 0;
}
