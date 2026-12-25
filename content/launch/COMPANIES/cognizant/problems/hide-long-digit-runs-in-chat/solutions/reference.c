#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int digit_at(const char* s, int n, int p) {
    return p < n && s[p] >= '0' && s[p] <= '9';
}

void hide_numbers(char* message, int k) {
    int n = (int)strlen(message), i = 0;
    while (i < n) {
        if (!digit_at(message, n, i)) {
            i++;
            continue;
        }
        int end = i, digits = 1;
        while (1) {
            if (digit_at(message, n, end + 1)) end += 1;
            else if (end + 1 < n && (message[end + 1] == '-' || message[end + 1] == '.') && digit_at(message, n, end + 2)) end += 2;
            else break;
            digits++;
        }
        if (digits >= k) {
            int left = digits - 2;
            for (int p = i; p <= end && left > 0; p++)
                if (message[p] >= '0' && message[p] <= '9') {
                    message[p] = '*';
                    left--;
                }
        }
        i = end + 1;
    }
}

static char buffer[100005];

int main(void) {
    int k;
    if (scanf("%d %100001s", &k, buffer) != 2) return 0;
    hide_numbers(buffer, k);
    printf("%s\n", buffer);
    return 0;
}
