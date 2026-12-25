#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void still_lit(int n, int m, const int* a, const int* b, int k, const int* offices, int* rooms, int* halls) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* cnt = (int*)calloc(n + 1, sizeof(int));
    char* office = (char*)calloc(n + 1, 1);
    char* off = (char*)calloc(n + 1, 1);
    int* ready = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int e = 0;
    for (int i = 0; i < m; i++) {
        to[e] = b[i];
        next[e] = head[a[i]];
        head[a[i]] = e++;
        to[e] = a[i];
        next[e] = head[b[i]];
        head[b[i]] = e++;
        cnt[a[i]]++;
        cnt[b[i]]++;
    }
    for (int i = 0; i < k; i++) office[offices[i]] = 1;
    int size = 0;
    for (int r = 1; r <= n; r++)
        if (!office[r] && cnt[r] <= 1) ready[size++] = r;
    *rooms = n;
    *halls = m;
    for (int i = 0; i < size; i++) {
        int room = ready[i];
        off[room] = 1;
        (*rooms)--;
        *halls -= cnt[room];
        for (int j = head[room]; j >= 0; j = next[j]) {
            int x = to[j];
            if (!off[x]) {
                cnt[x]--;
                if (cnt[x] == 1 && !office[x]) ready[size++] = x;
            }
        }
    }
    free(head); free(next); free(to); free(cnt); free(office); free(off); free(ready);
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* offices = (int*)malloc((k + 1) * sizeof(int));
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &offices[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int rooms, halls;
    still_lit(n, m, a, b, k, offices, &rooms, &halls);
    printf("%d %d\n", rooms, halls);
    free(offices); free(a); free(b);
    return 0;
}
