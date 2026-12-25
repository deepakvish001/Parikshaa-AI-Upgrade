#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char names[27];
    int n, k, done;
    int idx[26];
} DutyList;

void duty_init(DutyList* duty, const char* names, int k) {
    strcpy(duty->names, names);
    duty->n = (int)strlen(names);
    duty->k = k;
    duty->done = 0;
    for (int i = 0; i < k; i++) duty->idx[i] = i;
}

int duty_has_next(const DutyList* duty) {
    return !duty->done;
}

/* Write the next team, or "-", into out (room for 27 characters). */
void duty_next(DutyList* duty, char* out) {
    if (duty->done) {
        strcpy(out, "-");
        return;
    }
    int n = duty->n, k = duty->k;
    for (int i = 0; i < k; i++) out[i] = duty->names[duty->idx[i]];
    out[k] = '\0';
    int i = k - 1;
    while (i >= 0 && duty->idx[i] == n - k + i) i--;
    if (i < 0) {
        duty->done = 1;
    } else {
        duty->idx[i]++;
        for (int j = i + 1; j < k; j++) duty->idx[j] = duty->idx[j - 1] + 1;
    }
}

int main(void) {
    char names[27];
    static char calls[20005];
    int k;
    if (scanf("%26s %d %20000s", names, &k, calls) != 3) return 0;
    DutyList duty;
    duty_init(&duty, names, k);
    char team[27];
    for (int c = 0; calls[c]; c++) {
        if (calls[c] == 'H') {
            puts(duty_has_next(&duty) ? "yes" : "no");
        } else {
            duty_next(&duty, team);
            puts(team);
        }
    }
    return 0;
}
