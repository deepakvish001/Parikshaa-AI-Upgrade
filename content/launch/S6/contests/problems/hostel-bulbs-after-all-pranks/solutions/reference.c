#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i] is the room that feeds room i, for i = 2..n. Writes the new string into result. */
void final_lights(int n, const int* parent, const char* lights, int q, const int* pressed, char* result) {
    int* flips = (int*)calloc(n + 1, sizeof(int));
    for (int j = 0; j < q; j++) flips[pressed[j]] ^= 1;
    for (int room = 2; room <= n; room++) flips[room] ^= flips[parent[room]];
    for (int room = 1; room <= n; room++) result[room - 1] = (lights[room - 1] - '0') ^ flips[room] ? '1' : '0';
    result[n] = '\0';
    free(flips);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* pressed = (int*)malloc(q * sizeof(int));
    char* lights = (char*)malloc(n + 1);
    char* result = (char*)malloc(n + 1);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    scanf("%s", lights);
    for (int j = 0; j < q; j++) scanf("%d", &pressed[j]);
    final_lights(n, parent, lights, q, pressed, result);
    printf("%s\n", result);
    free(parent);
    free(pressed);
    free(lights);
    free(result);
    return 0;
}
