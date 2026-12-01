#include <stdio.h>
#include <stdlib.h>

/* One side of the trolley: books with, next to each, the biggest thickness from the bottom of this
   stack up to it. The top is the book at this end of the row. */
typedef struct {
    int *val, *mx;
    int size;
} Side;

static int *tmp;

static void side_push(Side *s, int x) {
    s->val[s->size] = x;
    s->mx[s->size] = (s->size == 0 || x > s->mx[s->size - 1]) ? x : s->mx[s->size - 1];
    s->size++;
}

/* dst is empty: move the bottom half of src (at least one book) to dst, rebuild both maxima. */
static void refill(Side *src, Side *dst) {
    int n = src->size, half = (n + 1) / 2;
    for (int i = 0; i < n; i++) tmp[i] = src->val[i];
    src->size = 0;
    for (int i = half; i < n; i++) side_push(src, tmp[i]);
    for (int i = half - 1; i >= 0; i--) side_push(dst, tmp[i]);
}

/* Runs the q operations; answers[] gets the result of every question. Returns their number. */
int run_trolley(const int *code, const int *arg, int q, int *answers) {
    Side left = {malloc(sizeof(int) * q), malloc(sizeof(int) * q), 0};
    Side right = {malloc(sizeof(int) * q), malloc(sizeof(int) * q), 0};
    tmp = malloc(sizeof(int) * q);
    int count = 0;
    for (int k = 0; k < q; k++) {
        if (code[k] == 1) side_push(&left, arg[k]);
        else if (code[k] == 2) side_push(&right, arg[k]);
        else if (code[k] == 3) {
            if (left.size == 0) refill(&right, &left);
            left.size--;
        } else if (code[k] == 4) {
            if (right.size == 0) refill(&left, &right);
            right.size--;
        } else {
            int best = -1;
            if (left.size > 0) best = left.mx[left.size - 1];
            if (right.size > 0 && right.mx[right.size - 1] > best) best = right.mx[right.size - 1];
            answers[count++] = best;
        }
    }
    free(left.val); free(left.mx); free(right.val); free(right.mx); free(tmp);
    return count;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int *code = malloc(sizeof(int) * q), *arg = malloc(sizeof(int) * q), *answers = malloc(sizeof(int) * q);
    for (int k = 0; k < q; k++) {
        scanf("%d", &code[k]);
        arg[k] = 0;
        if (code[k] <= 2) scanf("%d", &arg[k]);
    }
    int count = run_trolley(code, arg, q, answers);
    for (int i = 0; i < count; i++) printf("%d\n", answers[i]);
    free(code); free(arg); free(answers);
    return 0;
}
