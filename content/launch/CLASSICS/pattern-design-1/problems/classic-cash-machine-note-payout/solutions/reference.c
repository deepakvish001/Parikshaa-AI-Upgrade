#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long values[6], stock[6];
static int kinds;

/* The m note values, from the smallest to the largest. The machine starts empty. */
void set_notes(int m, const long long* note_values) {
    kinds = m;
    for (int i = 0; i < m; i++) values[i] = note_values[i], stock[i] = 0;
}

/* Add counts[i] notes of the i-th value. */
void deposit(const long long* counts) {
    for (int i = 0; i < kinds; i++) stock[i] += counts[i];
}

/* Write the notes given of each value to paid and return 1, or return 0 if the machine refuses. */
int withdraw(long long amount, long long* paid) {
    long long rest = amount;
    for (int i = kinds - 1; i >= 0; i--) {
        long long fit = rest / values[i];
        paid[i] = stock[i] < fit ? stock[i] : fit;
        rest -= paid[i] * values[i];
    }
    if (rest != 0) return 0;
    for (int i = 0; i < kinds; i++) stock[i] -= paid[i];
    return 1;
}

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    long long note_values[6], counts[6], paid[6], amount;
    for (int i = 0; i < m; i++) scanf("%lld", &note_values[i]);
    set_notes(m, note_values);
    while (q--) {
        char op[4];
        if (scanf("%3s", op) != 1) break;
        if (op[0] == 'i') {
            for (int i = 0; i < m; i++) scanf("%lld", &counts[i]);
            deposit(counts);
        } else {
            if (scanf("%lld", &amount) != 1) break;
            if (!withdraw(amount, paid)) {
                puts("-1");
                continue;
            }
            for (int i = 0; i < m; i++) printf("%lld%c", paid[i], i + 1 < m ? ' ' : '\n');
        }
    }
    return 0;
}
