#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int* at;
    int len, cap;
} List;

/* Operation i is (t[i], v[i]). Write the picked codes into out and return how many. */
int shelf(int q, const int* t, const int* v, int* out) {
    static List places[100001];
    static int code[100000], slot[100000];
    int size = 0, picks = 0;
    for (int i = 0; i < q; i++) {
        int x = v[i];
        if (t[i] == 1) {
            List* mine = &places[x];
            if (mine->len == mine->cap) {
                mine->cap = mine->cap ? mine->cap * 2 : 4;
                mine->at = (int*)realloc(mine->at, mine->cap * sizeof(int));
            }
            code[size] = x;
            slot[size] = mine->len;
            mine->at[mine->len++] = size++;
        } else if (t[i] == 2) {
            if (!places[x].len) continue;
            int hole = places[x].at[--places[x].len];
            size--;
            if (hole < size) {
                code[hole] = code[size];
                slot[hole] = slot[size];
                places[code[hole]].at[slot[hole]] = hole;
            }
        } else {
            out[picks++] = code[x];
        }
    }
    return picks;
}

int main(void) {
    static int t[100000], v[100000], out[100000];
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) scanf("%d %d", &t[i], &v[i]);
    int picks = shelf(q, t, v, out);
    for (int i = 0; i < picks; i++) printf("%d\n", out[i]);
    return 0;
}
