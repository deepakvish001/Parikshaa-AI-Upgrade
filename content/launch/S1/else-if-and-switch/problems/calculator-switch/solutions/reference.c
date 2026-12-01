#include <stdio.h>

int main(void) {
    long long a, b, res = 0;
    char op;
    if (scanf("%lld %c %lld", &a, &op, &b) != 3) return 0;
    if ((op == '/' || op == '%') && b == 0) {
        printf("ERROR\n");
        return 0;
    }
    switch (op) {
        case '+': res = a + b; break;
        case '-': res = a - b; break;
        case '*': res = a * b; break;
        case '/': res = a / b; break;
        case '%': res = a % b; break;
    }
    printf("%lld\n", res);
    return 0;
}
