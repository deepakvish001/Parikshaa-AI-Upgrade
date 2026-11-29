#include <stdio.h>
#include <string.h>

/* Walk both versions part by part. A version that has run out gives 0 for every missing part.
   Returns 1 if a is newer, -1 if b is newer, 0 if they are the same version. */
int compare_versions(const char *a, const char *b) {
    int n = (int)strlen(a), m = (int)strlen(b);
    int i = 0, j = 0;
    while (i < n || j < m) {
        long long x = 0, y = 0;
        while (i < n && a[i] != '.') { x = x * 10 + (a[i] - '0'); i++; }
        while (j < m && b[j] != '.') { y = y * 10 + (b[j] - '0'); j++; }
        if (x != y) return x > y ? 1 : -1;
        i++;
        j++;
    }
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char a[80], b[80];
    while (t--) {
        scanf("%79s %79s", a, b);
        int c = compare_versions(a, b);
        puts(c > 0 ? "FIRST" : c < 0 ? "SECOND" : "SAME");
    }
    return 0;
}
