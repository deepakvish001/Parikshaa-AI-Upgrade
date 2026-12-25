#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LIMITQ 26
typedef struct {
    int l, r, lies;
} Part;
static int code_x = 0, lie_at = 0, used = 0;
static Part truth_parts[200];
static int truth_count = 0;

static int keep_parts(const Part* parts, int count, int m, int yes, Part* out) {
    int size = 0;
    for (int i = 0; i < count; i++) {
        Part p = parts[i];
        if (p.l <= m) {
            int c = p.lies + (yes ? 0 : 1);
            if (c <= 1) out[size++] = (Part){p.l, p.r < m ? p.r : m, c};
        }
        if (p.r > m) {
            int c = p.lies + (yes ? 1 : 0);
            if (c <= 1) out[size++] = (Part){p.l > m + 1 ? p.l : m + 1, p.r, c};
        }
    }
    return size;
}

static long long weight_of(const Part* parts, int count, long long rem) {
    long long sum = 0;
    for (int i = 0; i < count; i++) sum += (parts[i].r - parts[i].l + 1LL) * (parts[i].lies ? 1 : rem);
    return sum;
}

int ask(int m) {
    static Part a[200], b[200];
    if (used >= LIMITQ) {
        puts("Too many questions");
        exit(0);
    }
    used++;
    int answer;
    if (code_x) {
        answer = (code_x <= m) != (used == lie_at);
    } else {
        long long rem = LIMITQ - used + 1 > 1 ? LIMITQ - used + 1 : 1;
        int na = keep_parts(truth_parts, truth_count, m, 1, a);
        int nb = keep_parts(truth_parts, truth_count, m, 0, b);
        long long wa = weight_of(a, na, rem), wb = weight_of(b, nb, rem);
        answer = wa > wb || (wa == wb && lie_at == 1);
    }
    truth_count = keep_parts(truth_parts, truth_count, m, answer, a);
    memcpy(truth_parts, a, truth_count * sizeof(Part));
    return answer;
}

int find_code(int n) {
    /* TODO: your code here */
    return 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d %d %d", &n, &code_x, &lie_at) != 3) return 0;
        used = 0;
        truth_parts[0] = (Part){1, n, 0};
        truth_count = 1;
        int found = find_code(n);
        if (code_x) printf("%d\n", found);
        else puts(truth_count == 1 && truth_parts[0].l == found && truth_parts[0].r == found ? "sure" : "not sure");
    }
    return 0;
}
