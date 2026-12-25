#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* kind[i] is '+', '-' or '?' and num[i] is its number.
   Writes the answers to the '?' lines into found, in order, and returns how many there are. */
int run_register(int q, const char* kind, const int* num, int* found) {
    enum { TOP = 100000 };
    static int size[TOP + 1], have[TOP + 1];
    int count = 0;
    for (int i = 0; i < q; i++) {
        int x = num[i];
        if (kind[i] != '?') {
            int want = kind[i] == '+' ? 1 : 0;
            if (have[x] == want) continue;
            int step = want ? 1 : -1;
            int lo = 1, hi = TOP;
            while (1) {
                int mid = (lo + hi) / 2;
                size[mid] += step;
                if (x == mid) break;
                if (x < mid) hi = mid - 1;
                else lo = mid + 1;
            }
            have[x] = want;
        } else {
            int k = x, answer = -1, lo = 1, hi = TOP;
            if (k <= size[(1 + TOP) / 2]) {
                while (answer == -1) {
                    int mid = (lo + hi) / 2;
                    int left = lo < mid ? size[(lo + mid - 1) / 2] : 0;
                    if (k <= left) {
                        hi = mid - 1;
                    } else if (have[mid] && k == left + 1) {
                        answer = mid;
                    } else {
                        k -= left + have[mid];
                        lo = mid + 1;
                    }
                }
            }
            found[count++] = answer;
        }
    }
    return count;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char* kind = (char*)malloc(q);
    int* num = (int*)malloc(q * sizeof(int));
    int* found = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf(" %c %d", &kind[i], &num[i]);
    int count = run_register(q, kind, num, found);
    for (int i = 0; i < count; i++) printf("%d\n", found[i]);
    free(kind);
    free(num);
    free(found);
    return 0;
}
