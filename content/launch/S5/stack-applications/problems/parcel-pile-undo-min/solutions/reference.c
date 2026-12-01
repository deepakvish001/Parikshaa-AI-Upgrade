#include <stdio.h>

#define MAXQ 200005

/* The pile is a stack on two parallel arrays: vals[i] is the weight of the i-th parcel from the bottom,
   mins[i] is the lightest weight among vals[0..i]. size is the number of parcels. */
static int vals[MAXQ], mins[MAXQ], size = 0;
/* hist is a stack of changes that can still be undone. */
static char hist_kind[MAXQ];
static int hist_w[MAXQ], hist_size = 0;

static void put_on_top(int w) {
    int low = (size == 0 || w < mins[size - 1]) ? w : mins[size - 1];
    vals[size] = w;
    mins[size] = low;
    size++;
}

static void push_parcel(int w) {
    put_on_top(w);
    hist_kind[hist_size] = '+';
    hist_w[hist_size++] = w;
}

static void pop_parcel(void) {
    if (size == 0) return; /* an empty pile: nothing happens and nothing is recorded */
    int w = vals[--size];
    hist_kind[hist_size] = '-';
    hist_w[hist_size++] = w;
}

/* Cancels the newest change still in hist. Returns '+', '-', or 0 if there was none. */
static char undo_last(void) {
    if (hist_size == 0) return 0;
    hist_size--;
    char kind = hist_kind[hist_size];
    if (kind == '+') size--;
    else put_on_top(hist_w[hist_size]);
    return kind;
}

static int lightest(void) {
    if (size == 0) return -1;
    return mins[size - 1];
}

int main(void) {
    int q;
    char c[4];
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        scanf("%3s", c);
        if (c[0] == '+') {
            int w;
            scanf("%d", &w);
            push_parcel(w);
        } else if (c[0] == '-') {
            pop_parcel();
        } else if (c[0] == 'u') {
            undo_last();
        } else {
            int ans = lightest();
            if (ans == -1) printf("EMPTY\n");
            else printf("%d\n", ans);
        }
    }
    return 0;
}
