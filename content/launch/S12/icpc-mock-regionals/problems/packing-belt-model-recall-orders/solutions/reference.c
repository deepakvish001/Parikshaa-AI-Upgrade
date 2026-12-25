#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the answers into out and returns how many there are. */
int serve_belt(int q, const int* kind, const int* model, int* out) {
    static int belt[100005], of[100005], cut[100005], live[100005];
    int head = 0, tail = 0, made = 0, left = 0, size = 0;
    for (int i = 0; i < q; i++) {
        int k = kind[i], t = model[i];
        if (k == 1) {
            of[++made] = t;
            belt[tail++] = made;
            live[t]++;
            left++;
        } else if (k == 4) {
            left -= live[t];
            live[t] = 0;
            cut[t] = made;
        } else {
            int taken = -1;
            while (tail > head && taken < 0) {
                int part = k == 2 ? belt[head++] : belt[--tail];
                if (part > cut[of[part]]) {
                    taken = part;
                    live[of[part]]--;
                    left--;
                }
            }
            out[size++] = taken;
        }
    }
    out[size++] = left;
    return size;
}

int main(void) {
    static int kind[100005], model[100005], out[100005];
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) scanf("%d %d", &kind[i], &model[i]);
    int size = serve_belt(q, kind, model, out);
    for (int i = 0; i < size; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}
