#include <stdio.h>

int main(void) {
    long long phone;
    int pin;
    if (scanf("%lld %d", &phone, &pin) != 2) return 0;   /* %lld for the long long */
    printf("Phone: %lld\n", phone);
    printf("PIN: %d\n", pin);
    return 0;
}
