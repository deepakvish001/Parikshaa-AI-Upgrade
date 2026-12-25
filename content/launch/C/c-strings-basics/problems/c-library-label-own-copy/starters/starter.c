#include <stdio.h>
#include <string.h>

int copyLabel(char *dst, const char *src, int width) {
// TODO: your code here
return 0;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int width;
        char code[64], box[64];
        if (scanf("%d %60s", &width, code) != 2) break;
        memset(box, '#', sizeof box);
        box[63] = '\0';
        int lost = copyLabel(box, code, width);
        int changed = 0;
        for (int i = 0; i < 63; i++)
            if (box[i] != '#') changed++;
        printf("[%s] %d %d\n", box, lost, changed);
    }
    return 0;
}
