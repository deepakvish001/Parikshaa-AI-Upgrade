#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* height[0..n-1] are poles 1..n. Question k is l[k]..r[k]. Write its answer in answer[k]. */
void links_inside(int n, const int* height, int q, const int* l, const int* r, int* answer) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int k = 0; k < q; k++) {
        next[k] = head[r[k]];
        head[r[k]] = k;
    }
    int* tree = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc(n * sizeof(int));
    int* partners = (int*)malloc((n + 1) * sizeof(int));
    int top = 0, total = 0;
    for (int right = 1; right <= n; right++) {
        int h = height[right - 1], count = 0;
        while (top > 0 && height[stack[top - 1] - 1] < h) partners[count++] = stack[--top];
        if (top > 0) {
            partners[count++] = stack[top - 1];
            if (height[stack[top - 1] - 1] == h) top--;
        }
        stack[top++] = right;
        for (int c = 0; c < count; c++) {
            total++;
            for (int i = partners[c]; i <= n; i += i & -i) tree[i]++;
        }
        for (int k = head[right]; k >= 0; k = next[k]) {
            int before = 0;
            for (int j = l[k] - 1; j; j &= j - 1) before += tree[j];
            answer[k] = total - before;
        }
    }
    free(head);
    free(next);
    free(tree);
    free(stack);
    free(partners);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* height = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &height[i]);
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d", &l[k], &r[k]);
    int* answer = (int*)calloc(q, sizeof(int));
    links_inside(n, height, q, l, r, answer);
    for (int k = 0; k < q; k++) printf("%d ", answer[k]);
    printf("\n");
    return 0;
}
