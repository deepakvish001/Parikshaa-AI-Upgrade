#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns 1 if the sorted tokens split into rows of 3 or more, else 0. */
int can_split(int n, const int* tokens) {
    int top = tokens[n - 1] + 4;
    int* left = (int*)calloc(top, sizeof(int));
    int* need = (int*)calloc(top, sizeof(int));
    for (int i = 0; i < n; i++) left[tokens[i]]++;
    int ok = 1;
    for (int i = 0; i < n && ok; i++) {
        int x = tokens[i];
        if (left[x] == 0) continue;
        left[x]--;
        if (need[x] > 0) {
            need[x]--;
            need[x + 1]++;
        } else if (left[x + 1] > 0 && left[x + 2] > 0) {
            left[x + 1]--;
            left[x + 2]--;
            need[x + 3]++;
        } else {
            ok = 0;
        }
    }
    free(left);
    free(need);
    return ok;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* tokens = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &tokens[i]);
    printf("%s\n", can_split(n, tokens) ? "YES" : "NO");
    free(tokens);
    return 0;
}
