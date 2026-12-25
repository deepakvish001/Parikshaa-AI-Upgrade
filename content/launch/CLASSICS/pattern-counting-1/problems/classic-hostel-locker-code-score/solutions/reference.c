#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the two counts into placed and misplaced. */
void score_guess(const char* secret, const char* guess, int* placed, int* misplaced) {
    int balance[10] = {0};
    int hit = 0, other = 0;
    for (int i = 0; secret[i] != '\0'; i++) {
        int s = secret[i] - '0', g = guess[i] - '0';
        if (s == g) {
            hit++;
        } else {
            if (balance[s] < 0) other++;
            balance[s]++;
            if (balance[g] > 0) other++;
            balance[g]--;
        }
    }
    *placed = hit;
    *misplaced = other;
}

static char secret_text[100005], guess_text[100005];

int main(void) {
    if (scanf("%100004s %100004s", secret_text, guess_text) != 2) return 0;
    int placed, misplaced;
    score_guess(secret_text, guess_text, &placed, &misplaced);
    printf("%d %d\n", placed, misplaced);
    return 0;
}
