#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int k, head, held;
    int** lists;
    const int* sizes;
    int* at;
    int* muted;
    int* ring;
} Feed;

Feed* feed_new(int k, int** lists, const int* sizes) {
    Feed* f = (Feed*)calloc(1, sizeof(Feed));
    f->k = k;
    f->lists = lists;
    f->sizes = sizes;
    f->at = (int*)calloc(k, sizeof(int));
    f->muted = (int*)calloc(k, sizeof(int));
    f->ring = (int*)calloc(k, sizeof(int));
    for (int i = 0; i < k; i++)
        if (sizes[i] > 0) f->ring[f->held++] = i;
    return f;
}

int feed_next(Feed* f) {
    while (f->held > 0) {
        int i = f->ring[f->head];
        f->head = (f->head + 1) % f->k;
        f->held--;
        if (f->muted[i]) continue;
        int story = f->lists[i][f->at[i]++];
        if (f->at[i] < f->sizes[i]) {
            f->ring[(f->head + f->held) % f->k] = i;
            f->held++;
        }
        return story;
    }
    return -1;
}

int feed_mute(Feed* f, int s) {
    int i = s - 1;
    if (f->muted[i]) return 0;
    f->muted[i] = 1;
    return f->sizes[i] - f->at[i];
}

int main(void) {
    int k, q;
    if (scanf("%d %d", &k, &q) != 2) return 0;
    int** lists = (int**)calloc(k, sizeof(int*));
    int* sizes = (int*)calloc(k, sizeof(int));
    for (int i = 0; i < k; i++) {
        scanf("%d", &sizes[i]);
        lists[i] = (int*)malloc((sizes[i] + 1) * sizeof(int));
        for (int j = 0; j < sizes[i]; j++) scanf("%d", &lists[i][j]);
    }
    Feed* f = feed_new(k, lists, sizes);
    while (q--) {
        char op[8];
        scanf("%7s", op);
        if (op[0] == 'm') {
            int s;
            scanf("%d", &s);
            printf("%d\n", feed_mute(f, s));
        } else {
            printf("%d\n", feed_next(f));
        }
    }
    return 0;
}
