#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int val_[100005], end_[100005], alive_ = 0, fen_[60005], size_;
static void add_(int at, int d) {
    for (; at <= size_; at += at & -at) fen_[at] += d;
}
/* kind[i] is 'S', 'R', 'G' or 'C' for command i + 1, with numbers a[i], b[i], c[i].
   Store each answer in out[i] for GET and COUNT: -1 means NONE. */
void run_store(int q, const char* kind, const int* a, const int* b, const int* c, int* out) {
    size_ = q + 1;
    int* first = (int*)calloc(q + 1, sizeof(int));
    int* nxt = (int*)calloc(q + 1, sizeof(int));
    int* old_val = (int*)calloc(q + 1, sizeof(int));
    int* old_end = (int*)calloc(q + 1, sizeof(int));
    int* stack = (int*)calloc(2 * q + 2, sizeof(int));
    for (int i = q; i >= 1; i--) {
        int p = kind[i - 1] == 'R' ? a[i - 1] : i - 1;
        nxt[i] = first[p];
        first[p] = i;
    }
    int top = 1;
    while (top > 0) {
        int node = stack[--top];
        if (node < 0) {
            node = -node;
            int key = a[node - 1];
            add_(end_[key], -1);
            alive_--;
            val_[key] = old_val[node];
            end_[key] = old_end[node];
            if (end_[key]) {
                add_(end_[key], 1);
                alive_++;
            }
            continue;
        }
        if (node > 0) {
            int key = a[node - 1];
            if (kind[node - 1] == 'S') {
                old_val[node] = val_[key];
                old_end[node] = end_[key];
                if (end_[key]) add_(end_[key], -1);
                else alive_++;
                val_[key] = b[node - 1];
                end_[key] = node + c[node - 1] < size_ ? node + c[node - 1] : size_;
                add_(end_[key], 1);
                stack[top++] = -node;
            } else if (kind[node - 1] == 'G') {
                out[node - 1] = end_[key] > node ? val_[key] : -1;
            } else if (kind[node - 1] == 'C') {
                int gone = 0;
                for (int at = node; at > 0; at &= at - 1) gone += fen_[at];
                out[node - 1] = alive_ - gone;
            }
        }
        for (int child = first[node]; child; child = nxt[child]) stack[top++] = child;
    }
    free(first);
    free(nxt);
    free(old_val);
    free(old_end);
    free(stack);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char* kind = (char*)calloc(q, 1);
    int* a = (int*)calloc(q, sizeof(int));
    int* b = (int*)calloc(q, sizeof(int));
    int* c = (int*)calloc(q, sizeof(int));
    int* out = (int*)calloc(q, sizeof(int));
    char name[16];
    for (int i = 0; i < q; i++) {
        scanf("%15s", name);
        kind[i] = name[0];
        if (name[0] == 'S') scanf("%d %d %d", &a[i], &b[i], &c[i]);
        else if (name[0] != 'C') scanf("%d", &a[i]);
    }
    run_store(q, kind, a, b, c, out);
    for (int i = 0; i < q; i++) {
        if (kind[i] != 'G' && kind[i] != 'C') continue;
        if (out[i] < 0) puts("NONE");
        else printf("%d\n", out[i]);
    }
    free(kind);
    free(a);
    free(b);
    free(c);
    free(out);
    return 0;
}
