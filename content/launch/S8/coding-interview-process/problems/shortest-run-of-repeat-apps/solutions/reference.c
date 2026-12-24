#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the start (or 0) and writes the length in *length. */
int noisy_stretch(int n, const int* apps, int k, int* length) {
    static int seen[100001];
    int noisy = 0, left = 0, start = 0;
    *length = 0;
    for (int right = 0; right < n; right++) {
        int app = apps[right];
        seen[app]++;
        if (seen[app] == 2) noisy++;
        while (noisy >= k) {
            if (*length == 0 || right - left + 1 < *length) {
                start = left + 1;
                *length = right - left + 1;
            }
            int gone = apps[left];
            if (seen[gone] == 2) noisy--;
            seen[gone]--;
            left++;
        }
    }
    return start;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* apps = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &apps[i]);
    int length;
    int start = noisy_stretch(n, apps, k, &length);
    printf("%d %d\n", start, length);
    return 0;
}
