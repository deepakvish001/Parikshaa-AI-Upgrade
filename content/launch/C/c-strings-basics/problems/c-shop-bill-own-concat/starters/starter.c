#include <stdio.h>
#include <string.h>

int addItem(char *bill, const char *item, int cap) {
// TODO: your code here
return 0;
}

int main(void) {
    int cap, q;
    if (scanf("%d %d", &cap, &q) != 2) return 0;
    char box[256];
    memset(box, '#', sizeof box);
    box[255] = '\0';
    box[0] = '\0';
    while (q--) {
        char item[32];
        if (scanf("%20s", item) != 1) break;
        printf("%d\n", addItem(box, item, cap));
    }
    int spilled = 0;
    for (int i = cap + 1; i < 255; i++)
        if (box[i] != '#') spilled = 1;
    printf("[%s]\n%s\n", box, spilled ? "spilled" : "safe");
    return 0;
}
