#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// TODO: your data goes here

void set_price(int clerk, int item, int price) {
    // TODO: your code here
    puts("OK");
}

void remove_item(int clerk, int item) {
    // TODO: your code here
    puts("OK");
}

void undo(int clerk) {
    // TODO: your code here
    puts("OK");
}

void redo(int clerk) {
    // TODO: your code here
    puts("OK");
}

void price_of(int item) {
    // TODO: your code here
    puts("NONE");
}

void who_of(int item) {
    // TODO: your code here
    puts("NONE");
}

int main(void) {
    int q, first, item, price;
    char word[16];
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        if (scanf("%15s %d", word, &first) != 2) return 0;
        if (strcmp(word, "SET") == 0) {
            if (scanf("%d %d", &item, &price) != 2) return 0;
            set_price(first, item, price);
        } else if (strcmp(word, "REMOVE") == 0) {
            if (scanf("%d", &item) != 1) return 0;
            remove_item(first, item);
        } else if (strcmp(word, "UNDO") == 0) undo(first);
        else if (strcmp(word, "REDO") == 0) redo(first);
        else if (strcmp(word, "PRICE") == 0) price_of(first);
        else who_of(first);  // viz: reply
    }
    return 0;
}
