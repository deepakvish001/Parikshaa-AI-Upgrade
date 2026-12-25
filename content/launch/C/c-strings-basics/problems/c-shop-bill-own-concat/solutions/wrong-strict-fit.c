#include <stdio.h>
#include <string.h>

int addItem(char *bill, const char *item, int cap) {
    int used = 0;
    while (bill[used] != '\0') used++;
    int len = 0;
    while (item[len] != '\0') len++;
    int sep = used > 0 ? 1 : 0;
    if (used + sep + len >= cap) return 0;
    if (sep) bill[used++] = '+';
    for (int i = 0; i <= len; i++) bill[used + i] = item[i];
    return 1;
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
