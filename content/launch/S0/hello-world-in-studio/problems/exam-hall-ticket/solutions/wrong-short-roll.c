#include <stdio.h>

int main(void) {
    char name[32];
    short roll;   /* a short holds at most 32767, but a roll number can be 1000000 */
    int room;
    if (scanf("%31s %hd %d", name, &roll, &room) != 3) return 0;
    printf("Name: %s\n", name);
    printf("Roll: %d\n", roll);
    printf("Room: %d\n", room);
    return 0;
}
