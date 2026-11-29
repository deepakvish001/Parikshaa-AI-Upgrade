#include <stdio.h>

int main(void) {
    char name[32];
    int roll, room;
    if (scanf("%31s %d %d", name, &roll, &room) != 3) return 0;
    printf("Name: %s\n", name);
    printf("Roll: %d\n", roll);
    printf("Room: %d\n", room);
    return 0;
}
