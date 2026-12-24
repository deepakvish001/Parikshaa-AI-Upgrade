#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long copied_letters(const char* keys) {
    long long length = 0, total = 0;
    for (int i = 0; keys[i]; i++) {
        if (keys[i] == '!') length = 0;
        else if (keys[i] != '<') length++;
        else if (length > 0) length--;
        total += length;
    }
    return total;
}

int main(void) {
    static char keys[100005];
    if (scanf("%100004s", keys) != 1) return 0;
    printf("%lld\n", copied_letters(keys));
    return 0;
}
